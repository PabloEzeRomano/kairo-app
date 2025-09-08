import { Injectable } from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { AnalyticsFiltersDto } from "./dto/analytics-filters.dto";
import {
  AnalyticsOverviewDto,
  TopHabitDto,
  ActivityByDayDto,
} from "./dto/analytics-overview.dto";

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getOverview(
    userId: string,
    filters: AnalyticsFiltersDto = {},
  ): Promise<AnalyticsOverviewDto> {
    // Calculate date range (default to last 14 days if not provided)
    const now = new Date();
    const defaultFrom = new Date(now);
    defaultFrom.setDate(now.getDate() - 14);

    const fromDate = filters.from ? new Date(filters.from) : defaultFrom;
    const toDate = filters.to ? new Date(filters.to) : now;

    // Set time boundaries for accurate date filtering
    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(23, 59, 59, 999);

    // Parallel queries for better performance
    const [
      tasksCompleted,
      focusSessionsData,
      habitsCompletedCount,
      topHabitData,
      dailyActivity,
    ] = await Promise.all([
      // Tasks completed in range
      this.prisma.task.count({
        where: {
          userId,
          completed: true,
          updatedAt: {
            gte: fromDate,
            lte: toDate,
          },
        },
      }),

      // Focus sessions data in range
      this.prisma.focusSession.aggregate({
        where: {
          userId,
          startedAt: {
            gte: fromDate,
            lte: toDate,
          },
          durationSec: {
            not: null,
          },
        },
        _sum: {
          durationSec: true,
        },
        _count: {
          durationSec: true,
        },
      }),

      // Habits completed count in range
      this.prisma.habitLog.count({
        where: {
          habit: {
            userId,
          },
          completed: true,
          date: {
            gte: fromDate,
            lte: toDate,
          },
        },
      }),

      // Top habit by completions
      this.getTopHabit(userId, fromDate, toDate),

      // Daily activity breakdown
      this.getDailyActivity(userId, fromDate, toDate),
    ]);

    const totalFocusSeconds = focusSessionsData._sum.durationSec || 0;
    const focusSessionCount = focusSessionsData._count.durationSec || 0;
    const avgFocusSession =
      focusSessionCount > 0 ? Math.round(totalFocusSeconds / focusSessionCount) : 0;

    return {
      tasksCompleted,
      totalFocusSeconds,
      avgFocusSession,
      habitsCompletedCount,
      topHabit: topHabitData,
      activityByDay: dailyActivity,
    };
  }

  private async getTopHabit(
    userId: string,
    fromDate: Date,
    toDate: Date,
  ): Promise<TopHabitDto | null> {
    const topHabitData = await this.prisma.habitLog.groupBy({
      by: ["habitId"],
      where: {
        habit: {
          userId,
        },
        completed: true,
        date: {
          gte: fromDate,
          lte: toDate,
        },
      },
      _count: {
        habitId: true,
      },
      orderBy: {
        _count: {
          habitId: "desc",
        },
      },
      take: 1,
    });

    if (topHabitData.length === 0) {
      return null;
    }

    const topHabit = topHabitData[0];
    const habit = await this.prisma.habit.findUnique({
      where: { id: topHabit.habitId },
      select: { title: true },
    });

    if (!habit) {
      return null;
    }

    return {
      habitId: topHabit.habitId,
      title: habit.title,
      count: topHabit._count.habitId,
    };
  }

  private async getDailyActivity(
    userId: string,
    fromDate: Date,
    toDate: Date,
  ): Promise<ActivityByDayDto[]> {
    // Generate array of days in range
    const days: ActivityByDayDto[] = [];
    const currentDate = new Date(fromDate);

    while (currentDate <= toDate) {
      const dayStart = new Date(currentDate);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(currentDate);
      dayEnd.setHours(23, 59, 59, 999);

      // Parallel queries for this day
      const [tasksCompleted, focusSeconds, habitsCompleted] = await Promise.all([
        // Tasks completed on this day
        this.prisma.task.count({
          where: {
            userId,
            completed: true,
            updatedAt: {
              gte: dayStart,
              lte: dayEnd,
            },
          },
        }),

        // Focus seconds on this day
        this.prisma.focusSession.aggregate({
          where: {
            userId,
            startedAt: {
              gte: dayStart,
              lte: dayEnd,
            },
            durationSec: {
              not: null,
            },
          },
          _sum: {
            durationSec: true,
          },
        }),

        // Habits completed on this day
        this.prisma.habitLog.count({
          where: {
            habit: {
              userId,
            },
            completed: true,
            date: {
              gte: dayStart,
              lte: dayEnd,
            },
          },
        }),
      ]);

      days.push({
        date: currentDate.toISOString().split("T")[0],
        tasksCompleted,
        focusSeconds: focusSeconds._sum.durationSec || 0,
        habitsCompleted,
      });

      // Move to next day
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return days;
  }
}
