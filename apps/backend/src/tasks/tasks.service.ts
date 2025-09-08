import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { RewardsService } from "../rewards/rewards.service";
import { Task, TaskPriority } from "@prisma/client";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { ToggleTaskDto } from "./dto/toggle-task.dto";
import { pointsForTaskPriority } from "../rewards/rules";

@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService,
    private rewardsService: RewardsService,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const { dueDate, ...taskData } = createTaskDto;

    return this.prisma.task.create({
      data: {
        ...taskData,
        dueDate: dueDate ? new Date(dueDate) : null,
        userId,
      },
    });
  }

  async findAllByDate(userId: string, date?: string): Promise<Task[]> {
    let whereClause: any = { userId };

    if (date) {
      // Parse the date and create a date range for the entire day
      const targetDate = new Date(date);
      if (isNaN(targetDate.getTime())) {
        throw new BadRequestException("Invalid date format. Use YYYY-MM-DD");
      }

      const startOfDay = new Date(targetDate);
      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date(targetDate);
      endOfDay.setHours(23, 59, 59, 999);

      whereClause.dueDate = {
        gte: startOfDay,
        lte: endOfDay,
      };
    }

    return this.prisma.task.findMany({
      where: whereClause,
      orderBy: { dueDate: "asc" },
    });
  }

  async findAll(
    userId: string,
    filters: {
      completed?: boolean;
      priority?: TaskPriority;
    } = {},
  ): Promise<Task[]> {
    const where: any = {
      userId,
      ...(filters.completed !== undefined && { completed: filters.completed }),
      ...(filters.priority && { priority: filters.priority }),
    };

    return this.prisma.task.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string, userId: string): Promise<Task> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException("Task not found");
    }

    if (task.userId !== userId) {
      throw new ForbiddenException("Access denied");
    }

    return task;
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
    userId: string,
  ): Promise<Task> {
    await this.findOne(id, userId); // Check ownership

    const { dueDate, ...taskData } = updateTaskDto;
    const updateData: any = { ...taskData };

    if (dueDate !== undefined) {
      updateData.dueDate = dueDate ? new Date(dueDate) : null;
    }

    return this.prisma.task.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    await this.findOne(id, userId); // Check ownership

    await this.prisma.task.delete({
      where: { id },
    });
  }

  async toggleComplete(
    id: string,
    toggleTaskDto: ToggleTaskDto,
    userId: string,
  ): Promise<Task> {
    const task = await this.findOne(id, userId); // Check ownership

    // Only grant reward if transitioning from incomplete to complete
    if (!task.completed && toggleTaskDto.completed) {
      const points = pointsForTaskPriority(task.priority);

      // Check if we already have a reward for this task to avoid double-rewarding
      const existingReward = await this.prisma.reward.findFirst({
        where: {
          userId,
          meta: {
            path: ["taskId"],
            equals: id,
          },
        },
      });

      if (!existingReward) {
        await this.rewardsService.createReward(
          {
            title: `Task completed: ${task.title}`,
            points,
            meta: { taskId: id, type: "task_completion" },
          },
          userId,
        );
      }
    }

    return this.prisma.task.update({
      where: { id },
      data: { completed: toggleTaskDto.completed },
    });
  }
}
