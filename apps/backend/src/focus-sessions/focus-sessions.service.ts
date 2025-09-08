import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { CreateFocusSessionDto } from "./dto/create-focus-session.dto";
import { StopFocusSessionDto } from "./dto/stop-focus-session.dto";
import { FocusSessionFiltersDto } from "./dto/focus-session-filters.dto";
import { FocusSession, FocusPlan } from "@prisma/client";

@Injectable()
export class FocusSessionsService {
  constructor(private prisma: PrismaService) {}

  async startSession(
    createFocusSessionDto: CreateFocusSessionDto,
    userId: string,
  ): Promise<FocusSession> {
    // If taskId is provided, verify it exists and belongs to the user
    if (createFocusSessionDto.taskId) {
      const task = await this.prisma.task.findUnique({
        where: { id: createFocusSessionDto.taskId },
      });

      if (!task) {
        throw new NotFoundException("Task not found");
      }

      if (task.userId !== userId) {
        throw new ForbiddenException("Access denied to this task");
      }
    }

    return this.prisma.focusSession.create({
      data: {
        userId,
        taskId: createFocusSessionDto.taskId,
        notes: createFocusSessionDto.notes,
      },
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

  async stopSession(
    stopFocusSessionDto: StopFocusSessionDto,
    userId: string,
  ): Promise<FocusSession> {
    // Find the session and verify ownership
    const session = await this.prisma.focusSession.findUnique({
      where: { id: stopFocusSessionDto.sessionId },
    });

    if (!session) {
      throw new NotFoundException("Focus session not found");
    }

    if (session.userId !== userId) {
      throw new ForbiddenException("Access denied to this focus session");
    }

    if (session.endedAt) {
      throw new ForbiddenException("Focus session already ended");
    }

    // Calculate duration in seconds
    const now = new Date();
    const durationSec = Math.floor(
      (now.getTime() - session.startedAt.getTime()) / 1000,
    );

    return this.prisma.focusSession.update({
      where: { id: stopFocusSessionDto.sessionId },
      data: {
        endedAt: now,
        durationSec,
      },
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

  async getSessions(
    userId: string,
    filters: FocusSessionFiltersDto = {},
  ): Promise<FocusSession[]> {
    const where: any = {
      userId,
    };

    // Apply date filters if provided
    if (filters.from || filters.to) {
      where.startedAt = {};
      if (filters.from) {
        where.startedAt.gte = new Date(filters.from);
      }
      if (filters.to) {
        where.startedAt.lte = new Date(filters.to);
      }
    }

    return this.prisma.focusSession.findMany({
      where,
      orderBy: { startedAt: "desc" },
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

  async getSessionById(
    sessionId: string,
    userId: string,
  ): Promise<FocusSession> {
    const session = await this.prisma.focusSession.findUnique({
      where: { id: sessionId },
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

    if (!session) {
      throw new NotFoundException("Focus session not found");
    }

    if (session.userId !== userId) {
      throw new ForbiddenException("Access denied to this focus session");
    }

    return session;
  }

  async startFromPlan(userId: string, plan: FocusPlan): Promise<FocusSession> {
    // Create a focus session starting now based on the plan
    // We ignore the scheduled startAt since we're starting immediately
    const notes = plan.note
      ? `${plan.note} (Planned duration: ${Math.floor(plan.durationSec / 60)} minutes)`
      : `Planned duration: ${Math.floor(plan.durationSec / 60)} minutes`;

    return this.prisma.focusSession.create({
      data: {
        userId,
        taskId: plan.taskId,
        notes,
      },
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
}
