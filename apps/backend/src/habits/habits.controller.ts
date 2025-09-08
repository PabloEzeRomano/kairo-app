import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { HabitsService } from "./habits.service";
import { CreateHabitDto } from "./dto/create-habit.dto";
import { UpdateHabitDto } from "./dto/update-habit.dto";
import { LogHabitDto } from "./dto/log-habit.dto";
import { HabitLogsFiltersDto } from "./dto/habit-logs-filters.dto";
import { HabitResponseDto } from "./dto/habit-response.dto";
import { HabitLogResponseDto } from "./dto/habit-log-response.dto";
import { HabitStreakDto } from "./dto/habit-streak.dto";
import { HabitWeekProgressDto } from "./dto/habit-week-progress.dto";

@ApiTags("habits")
@Controller("habits")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new habit" })
  @ApiResponse({
    status: 201,
    description: "Habit created successfully",
    type: HabitResponseDto,
  })
  @ApiResponse({
    status: 400,
    description:
      "Invalid request data or missing timesPerWeek for CUSTOM frequency",
  })
  createHabit(@Body() createHabitDto: CreateHabitDto, @Request() req) {
    return this.habitsService.createHabit(createHabitDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: "Get all habits for current user" })
  @ApiResponse({
    status: 200,
    description: "Habits retrieved successfully",
    type: [HabitResponseDto],
  })
  getHabits(@Request() req) {
    return this.habitsService.getHabits(req.user.id);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a specific habit by ID" })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Habit retrieved successfully",
    type: HabitResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  getHabitById(@Param("id") id: string, @Request() req) {
    return this.habitsService.getHabitById(id, req.user.id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a habit" })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Habit updated successfully",
    type: HabitResponseDto,
  })
  @ApiResponse({
    status: 400,
    description:
      "Invalid request data or missing timesPerWeek for CUSTOM frequency",
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  updateHabit(
    @Param("id") id: string,
    @Body() updateHabitDto: UpdateHabitDto,
    @Request() req,
  ) {
    return this.habitsService.updateHabit(id, updateHabitDto, req.user.id);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a habit" })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Habit deleted successfully",
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  deleteHabit(@Param("id") id: string, @Request() req) {
    return this.habitsService.deleteHabit(id, req.user.id);
  }

  @Post(":id/log")
  @ApiOperation({ summary: "Log a habit completion" })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 201,
    description: "Habit logged successfully",
    type: HabitLogResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  logHabit(
    @Param("id") id: string,
    @Body() logHabitDto: LogHabitDto,
    @Request() req,
  ) {
    return this.habitsService.logHabit(id, logHabitDto, req.user.id);
  }

  @Get(":id/logs")
  @ApiOperation({ summary: "Get habit logs with optional date filtering" })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Habit logs retrieved successfully",
    type: [HabitLogResponseDto],
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  getHabitLogs(
    @Param("id") id: string,
    @Query() filters: HabitLogsFiltersDto,
    @Request() req,
  ) {
    return this.habitsService.getHabitLogs(id, req.user.id, filters);
  }

  @Get(":id/stats")
  @ApiOperation({ summary: "Get habit statistics" })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Habit statistics retrieved successfully",
    schema: {
      type: "object",
      properties: {
        totalLogs: { type: "number" },
        completedLogs: { type: "number" },
        completionRate: { type: "number" },
        streak: { type: "number" },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  getHabitStats(@Param("id") id: string, @Request() req) {
    return this.habitsService.getHabitStats(id, req.user.id);
  }

  @Get(":id/streak")
  @ApiOperation({
    summary: "Get habit streak information",
    description:
      "Get current streak and best historical streak for a habit. Streak counts consecutive completed days.",
  })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Habit streak information retrieved successfully",
    type: HabitStreakDto,
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  getHabitStreak(@Param("id") id: string, @Request() req) {
    return this.habitsService.getStreak(id, req.user.id);
  }

  @Get(":id/progress-week")
  @ApiOperation({
    summary: "Get weekly progress for a habit",
    description:
      "Get completion status for each day of a week. If weekStart is not provided, uses current week starting Monday.",
  })
  @ApiParam({ name: "id", description: "Habit ID" })
  @ApiResponse({
    status: 200,
    description: "Weekly progress retrieved successfully",
    type: HabitWeekProgressDto,
  })
  @ApiResponse({
    status: 404,
    description: "Habit not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this habit",
  })
  @ApiResponse({
    status: 400,
    description: "Invalid weekStart date format",
  })
  getHabitWeekProgress(
    @Param("id") id: string,
    @Request() req,
    @Query("weekStart") weekStart?: string,
  ) {
    return this.habitsService.getWeekProgress(id, req.user.id, weekStart);
  }
}
