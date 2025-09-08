import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { Task, TaskPriority } from "@prisma/client";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { ToggleTaskDto } from "./dto/toggle-task.dto";
import { TaskResponseDto } from "./dto/task-response.dto";
import { TasksService } from "./tasks.service";

@ApiTags("tasks")
@Controller("tasks")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({
    summary: "Create a new task",
    description:
      "Create a new task for the authenticated user. Due date should be in ISO format.",
  })
  @ApiResponse({
    status: 201,
    description: "Task created successfully",
    type: TaskResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Invalid input data",
  })
  create(@Body() createTaskDto: CreateTaskDto, @Request() req): Promise<Task> {
    console.log("createTaskDto", createTaskDto);
    console.log("req.user.id", req.user.id);
    return this.tasksService.create(createTaskDto, req.user.id);
  }

  @Get()
  @ApiOperation({
    summary: "Get tasks for current user",
    description:
      "Get all tasks for the authenticated user. Optionally filter by completion status, priority, or specific date.",
  })
  @ApiResponse({
    status: 200,
    description: "Tasks retrieved successfully",
    type: [TaskResponseDto],
  })
  @ApiQuery({
    name: "date",
    required: false,
    type: String,
    description: "Filter tasks by due date (YYYY-MM-DD format)",
    example: "2023-12-25",
  })
  @ApiQuery({
    name: "completed",
    required: false,
    type: Boolean,
    description: "Filter by completion status",
  })
  @ApiQuery({
    name: "priority",
    required: false,
    enum: ["LOW", "MEDIUM", "HIGH", "URGENT"],
    description: "Filter by priority level",
  })
  async findAll(
    @Request() req,
    @Query("date") date?: string,
    @Query("completed") completed?: boolean,
    @Query("priority") priority?: string,
  ): Promise<Task[]> {
    // If date is provided, use date filtering
    if (date) {
      return this.tasksService.findAllByDate(req.user.id, date);
    }

    // Otherwise use general filtering
    const filters: any = {};
    if (completed !== undefined) {
      filters.completed = !!completed;
    }
    if (priority) {
      filters.priority = priority as TaskPriority;
    }

    return this.tasksService.findAll(req.user.id, filters);
  }

  @Get(":id")
  @ApiOperation({
    summary: "Get task by ID",
    description:
      "Retrieve a specific task by ID. Only accessible by the task owner.",
  })
  @ApiResponse({
    status: 200,
    description: "Task retrieved successfully",
    type: TaskResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Task not found or access denied",
  })
  findOne(@Param("id") id: string, @Request() req): Promise<Task> {
    return this.tasksService.findOne(id, req.user.id);
  }

  @Patch(":id")
  @ApiOperation({
    summary: "Update task",
    description:
      "Update task fields. Only the task owner can update. Due date should be in ISO format.",
  })
  @ApiResponse({
    status: 200,
    description: "Task updated successfully",
    type: TaskResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Task not found or access denied",
  })
  @ApiResponse({
    status: 400,
    description: "Invalid input data",
  })
  update(
    @Param("id") id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @Request() req,
  ): Promise<Task> {
    return this.tasksService.update(id, updateTaskDto, req.user.id);
  }

  @Patch(":id/toggle")
  @ApiOperation({
    summary: "Set task completion status",
    description:
      "Set the completion status of a task (true/false). Ownership is verified.",
  })
  @ApiResponse({
    status: 200,
    description: "Task completion status updated successfully",
    type: TaskResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Task not found or access denied",
  })
  toggleComplete(
    @Param("id") id: string,
    @Body() toggleTaskDto: ToggleTaskDto,
    @Request() req,
  ): Promise<Task> {
    return this.tasksService.toggleComplete(id, toggleTaskDto, req.user.id);
  }

  @Delete(":id")
  @ApiOperation({
    summary: "Delete task",
    description:
      "Permanently delete a task. Only the task owner can delete. This action cannot be undone.",
  })
  @ApiResponse({
    status: 200,
    description: "Task deleted successfully",
  })
  @ApiResponse({
    status: 404,
    description: "Task not found or access denied",
  })
  remove(@Param("id") id: string, @Request() req): Promise<void> {
    return this.tasksService.remove(id, req.user.id);
  }
}
