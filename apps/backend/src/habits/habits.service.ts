import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { RewardsService } from "../rewards/rewards.service";
import { CreateHabitDto } from "./dto/create-habit.dto";
import { UpdateHabitDto } from "./dto/update-habit.dto";
import { LogHabitDto } from "./dto/log-habit.dto";
import { HabitLogsFiltersDto } from "./dto/habit-logs-filters.dto";
import { HabitStreakDto } from "./dto/habit-streak.dto";
import {
  HabitWeekProgressDto,
  DayProgressDto,
} from "./dto/habit-week-progress.dto";
import { Habit, HabitLog, HabitFrequency } from "@prisma/client";
import { getNewMilestone } from "../rewards/rules";

@Injectable()
export class HabitsService {
  constructor(
    private prisma: PrismaService,
    private rewardsService: RewardsService,
  ) {}

  async createHabit(
    createHabitDto: CreateHabitDto,
    userId: string,
  ): Promise<Habit> {
    // Validate timesPerWeek for CUSTOM frequency
    if (
      createHabitDto.frequency === HabitFrequency.CUSTOM &&
      !createHabitDto.timesPerWeek
    ) {
      throw new BadRequestException(
        "timesPerWeek is required for CUSTOM frequency",
      );
    }

    return this.prisma.habit.create({
      data: {
        ...createHabitDto,
        userId,
      },
    });
  }

  async getHabits(userId: string): Promise<Habit[]> {
    return this.prisma.habit.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  async getHabitById(habitId: string, userId: string): Promise<Habit> {
    const habit = await this.prisma.habit.findUnique({
      where: { id: habitId },
    });

    if (!habit) {
      throw new NotFoundException("Habit not found");
    }

    if (habit.userId !== userId) {
      throw new ForbiddenException("Access denied to this habit");
    }

    return habit;
  }

  async updateHabit(
    habitId: string,
    updateHabitDto: UpdateHabitDto,
    userId: string,
  ): Promise<Habit> {
    // Check ownership first
    await this.getHabitById(habitId, userId);

    // Validate timesPerWeek for CUSTOM frequency
    if (
      updateHabitDto.frequency === HabitFrequency.CUSTOM &&
      !updateHabitDto.timesPerWeek
    ) {
      throw new BadRequestException(
        "timesPerWeek is required for CUSTOM frequency",
      );
    }

    return this.prisma.habit.update({
      where: { id: habitId },
      data: updateHabitDto,
    });
  }

  async deleteHabit(habitId: string, userId: string): Promise<void> {
    // Check ownership first
    await this.getHabitById(habitId, userId);

    await this.prisma.habit.delete({
      where: { id: habitId },
    });
  }

  async logHabit(
    habitId: string,
    logHabitDto: LogHabitDto,
    userId: string,
  ): Promise<HabitLog> {
    // Check ownership first
    const habit = await this.getHabitById(habitId, userId);

    const date = logHabitDto.date ? new Date(logHabitDto.date) : new Date();
    // Set time to start of day for consistent date comparison
    date.setHours(0, 0, 0, 0);

    // Get current streak before logging
    const previousStreak = await this.getCurrentStreak(habitId);

    // Upsert the habit log (create or update if exists)
    const habitLog = await this.prisma.habitLog.upsert({
      where: {
        habitId_date: {
          habitId,
          date,
        },
      },
      update: {
        completed: true, // Toggle completion status
      },
      create: {
        habitId,
        date,
        completed: true,
      },
    });

    // Check for new streak milestone after logging
    const currentStreak = await this.getCurrentStreak(habitId);
    const newMilestone = getNewMilestone(currentStreak, previousStreak);

    if (newMilestone) {
      // Check if we already have a reward for this milestone to avoid double-rewarding
      const existingReward = await this.prisma.reward.findFirst({
        where: {
          userId,
          meta: {
            path: ["habitId", "milestone"],
            equals: [habitId, newMilestone.streak],
          },
        },
      });

      if (!existingReward) {
        await this.rewardsService.createReward(
          {
            title: `${habit.title} - ${newMilestone.title}`,
            points: newMilestone.points,
            meta: {
              habitId,
              milestone: newMilestone.streak,
              type: "habit_milestone",
            },
          },
          userId,
        );
      }
    }

    return habitLog;
  }

  async getHabitLogs(
    habitId: string,
    userId: string,
    filters: HabitLogsFiltersDto = {},
  ): Promise<HabitLog[]> {
    // Check ownership first
    await this.getHabitById(habitId, userId);

    const where: any = {
      habitId,
    };

    // Apply date filters if provided
    if (filters.from || filters.to) {
      where.date = {};
      if (filters.from) {
        where.date.gte = new Date(filters.from);
      }
      if (filters.to) {
        where.date.lte = new Date(filters.to);
      }
    }

    return this.prisma.habitLog.findMany({
      where,
      orderBy: { date: "desc" },
    });
  }

  async getHabitStats(
    habitId: string,
    userId: string,
  ): Promise<{
    totalLogs: number;
    completedLogs: number;
    completionRate: number;
    streak: number;
  }> {
    // Check ownership first
    await this.getHabitById(habitId, userId);

    const logs = await this.prisma.habitLog.findMany({
      where: { habitId },
      orderBy: { date: "desc" },
    });

    const totalLogs = logs.length;
    const completedLogs = logs.filter((log) => log.completed).length;
    const completionRate =
      totalLogs > 0 ? (completedLogs / totalLogs) * 100 : 0;

    // Calculate current streak
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const log of logs) {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);

      if (log.completed && logDate.getTime() === today.getTime()) {
        streak++;
        today.setDate(today.getDate() - 1);
      } else if (log.completed && logDate.getTime() === today.getTime()) {
        streak++;
        today.setDate(today.getDate() - 1);
      } else {
        break;
      }
    }

    return {
      totalLogs,
      completedLogs,
      completionRate: Math.round(completionRate * 100) / 100,
      streak,
    };
  }

  async getStreak(habitId: string, userId: string): Promise<HabitStreakDto> {
    // Check ownership first
    await this.getHabitById(habitId, userId);

    // Get all completed logs ordered by date descending
    const completedLogs = await this.prisma.habitLog.findMany({
      where: {
        habitId,
        completed: true,
      },
      orderBy: { date: "desc" },
    });

    if (completedLogs.length === 0) {
      return {
        currentStreak: 0,
        bestStreak: 0,
        lastCompletedDate: undefined,
      };
    }

    // Calculate current streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let currentStreak = 0;
    let checkDate = new Date(today);
    let lastCompletedDate: Date | undefined;

    // Check if today is completed
    const todayLog = completedLogs.find((log) => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      return logDate.getTime() === checkDate.getTime();
    });

    if (todayLog) {
      currentStreak = 1;
      lastCompletedDate = new Date(todayLog.date);
      checkDate.setDate(checkDate.getDate() - 1);
    }

    // Count consecutive days backward
    for (const log of completedLogs) {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);

      if (logDate.getTime() === checkDate.getTime()) {
        currentStreak++;
        if (!lastCompletedDate) {
          lastCompletedDate = new Date(log.date);
        }
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (logDate.getTime() < checkDate.getTime()) {
        // Gap found, streak is broken
        break;
      }
    }

    // Calculate best streak
    let bestStreak = 0;
    let tempStreak = 0;
    let previousDate: Date | null = null;

    for (const log of completedLogs) {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);

      if (previousDate === null) {
        tempStreak = 1;
      } else {
        const dayDiff = Math.floor(
          (previousDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24),
        );
        if (dayDiff === 1) {
          tempStreak++;
        } else {
          bestStreak = Math.max(bestStreak, tempStreak);
          tempStreak = 1;
        }
      }
      previousDate = logDate;
    }

    bestStreak = Math.max(bestStreak, tempStreak);

    return {
      currentStreak,
      bestStreak,
      lastCompletedDate: lastCompletedDate?.toISOString(),
    };
  }

  async getWeekProgress(
    habitId: string,
    userId: string,
    weekStart?: string,
  ): Promise<HabitWeekProgressDto> {
    // Check ownership first
    await this.getHabitById(habitId, userId);

    // Calculate week start (Monday) and end (Sunday)
    let startDate: Date;
    if (weekStart) {
      startDate = new Date(weekStart);
      if (isNaN(startDate.getTime())) {
        throw new BadRequestException(
          "Invalid weekStart date format. Use YYYY-MM-DD",
        );
      }
    } else {
      // Default to current week starting on Monday
      const today = new Date();
      const dayOfWeek = today.getDay();
      const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Sunday = 0, so 6 days back
      startDate = new Date(today);
      startDate.setDate(today.getDate() - daysToMonday);
    }

    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);
    endDate.setHours(23, 59, 59, 999);

    // Get all logs for this week
    const weekLogs = await this.prisma.habitLog.findMany({
      where: {
        habitId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { date: "asc" },
    });

    // Create a map of date -> completion status
    const logMap = new Map<string, boolean>();
    weekLogs.forEach((log) => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      const dateKey = logDate.toISOString().split("T")[0];
      logMap.set(dateKey, log.completed);
    });

    // Generate 7 days array
    const days: DayProgressDto[] = [];
    let totalCompletions = 0;

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      currentDate.setHours(0, 0, 0, 0);

      const dateKey = currentDate.toISOString().split("T")[0];
      const completed = logMap.get(dateKey) || false;

      if (completed) {
        totalCompletions++;
      }

      days.push({
        date: dateKey,
        completed,
      });
    }

    const completionRate = (totalCompletions / 7) * 100;

    return {
      weekStart: startDate.toISOString().split("T")[0],
      weekEnd: endDate.toISOString().split("T")[0],
      days,
      totalCompletions,
      completionRate: Math.round(completionRate * 100) / 100,
    };
  }

  private async getCurrentStreak(habitId: string): Promise<number> {
    // Get all completed logs ordered by date descending
    const completedLogs = await this.prisma.habitLog.findMany({
      where: {
        habitId,
        completed: true,
      },
      orderBy: { date: "desc" },
    });

    if (completedLogs.length === 0) {
      return 0;
    }

    // Calculate current streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let currentStreak = 0;
    let checkDate = new Date(today);

    // Check if today is completed
    const todayLog = completedLogs.find((log) => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      return logDate.getTime() === checkDate.getTime();
    });

    if (todayLog) {
      currentStreak = 1;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    // Count consecutive days backward
    for (const log of completedLogs) {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);

      if (logDate.getTime() === checkDate.getTime()) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (logDate.getTime() < checkDate.getTime()) {
        // Gap found, streak is broken
        break;
      }
    }

    return currentStreak;
  }
}
