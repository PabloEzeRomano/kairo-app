import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { FocusSessionsService } from "../focus-sessions/focus-sessions.service";
import { CreateFocusPlanDto } from "./dto/create-focus-plan.dto";
import { FocusPlanFiltersDto } from "./dto/focus-plan-filters.dto";
import { ActivateFocusPlanDto } from "./dto/activate-focus-plan.dto";
import { FocusPlan } from "@prisma/client";

@Injectable()
export class FocusPlansService {
  constructor(
    private prisma: PrismaService,
    private focusSessionsService: FocusSessionsService,
  ) {}

  async createFocusPlan(
    createFocusPlanDto: CreateFocusPlanDto,
    userId: string,
  ): Promise<FocusPlan> {
    const { startAt, ...planData } = createFocusPlanDto;

    // Validate that startAt is in the future
    const startDate = new Date(startAt);
    const now = new Date();
    if (startDate <= now) {
      throw new BadRequestException("Start time must be in the future");
    }

    // If taskId is provided, verify it belongs to the user
    if (createFocusPlanDto.taskId) {
      const task = await this.prisma.task.findUnique({
        where: { id: createFocusPlanDto.taskId },
      });

      if (!task) {
        throw new NotFoundException("Task not found");
      }

      if (task.userId !== userId) {
        throw new ForbiddenException("Access denied to this task");
      }
    }

    return this.prisma.focusPlan.create({
      data: {
        ...planData,
        startAt: startDate,
        userId,
      },
    });
  }

  async getUpcomingPlans(
    userId: string,
    filters: FocusPlanFiltersDto = {},
  ): Promise<FocusPlan[]> {
    const now = new Date();
    const defaultTo = new Date();
    defaultTo.setDate(now.getDate() + 7); // Default to 7 days from now

    const where: any = {
      userId,
      startAt: {
        gte: filters.from ? new Date(filters.from) : now,
        lte: filters.to ? new Date(filters.to) : defaultTo,
      },
    };

    return this.prisma.focusPlan.findMany({
      where,
      orderBy: { startAt: "asc" },
      include: {
        task: {
          select: {
            id: true,
            title: true,
            description: true,
          },
        },
      },
    });
  }

  async getFocusPlanById(planId: string, userId: string): Promise<FocusPlan> {
    const plan = await this.prisma.focusPlan.findUnique({
      where: { id: planId },
      include: {
        task: {
          select: {
            id: true,
            title: true,
            description: true,
          },
        },
      },
    });

    if (!plan) {
      throw new NotFoundException("Focus plan not found");
    }

    if (plan.userId !== userId) {
      throw new ForbiddenException("Access denied to this focus plan");
    }

    return plan;
  }

  async deleteFocusPlan(planId: string, userId: string): Promise<void> {
    // Check ownership first
    await this.getFocusPlanById(planId, userId);

    await this.prisma.focusPlan.delete({
      where: { id: planId },
    });
  }

  async activateFocusPlan(
    planId: string,
    userId: string,
    activateDto: ActivateFocusPlanDto = {},
  ): Promise<{ focusSession: any; planDeleted: boolean }> {
    // Get the plan and verify ownership
    const plan = await this.getFocusPlanById(planId, userId);

    // Create a focus session starting now based on the plan
    const focusSession = await this.focusSessionsService.startFromPlan(
      userId,
      plan,
    );

    let planDeleted = false;

    // Optionally delete the plan after activation
    if (activateDto.deleteAfterActivation) {
      await this.prisma.focusPlan.delete({
        where: { id: planId },
      });
      planDeleted = true;
    }

    return {
      focusSession,
      planDeleted,
    };
  }
}
