import { ApiProperty } from "@nestjs/swagger";

export class TopHabitDto {
  @ApiProperty({
    description: "Habit ID",
    example: "cmf5nxxyo000bu0c711kk60wm",
  })
  habitId: string;

  @ApiProperty({
    description: "Habit title",
    example: "Daily meditation",
  })
  title: string;

  @ApiProperty({
    description: "Number of completions in the date range",
    example: 14,
  })
  count: number;
}

export class ActivityByDayDto {
  @ApiProperty({
    description: "Date in YYYY-MM-DD format",
    example: "2023-12-25",
  })
  date: string;

  @ApiProperty({
    description: "Number of tasks completed on this day",
    example: 3,
  })
  tasksCompleted: number;

  @ApiProperty({
    description: "Total focus time in seconds on this day",
    example: 3600,
  })
  focusSeconds: number;

  @ApiProperty({
    description: "Number of habits completed on this day",
    example: 2,
  })
  habitsCompleted: number;
}

export class AnalyticsOverviewDto {
  @ApiProperty({
    description: "Total number of tasks completed in the date range",
    example: 25,
  })
  tasksCompleted: number;

  @ApiProperty({
    description: "Total focus time in seconds across all sessions in the date range",
    example: 7200,
  })
  totalFocusSeconds: number;

  @ApiProperty({
    description: "Average focus session duration in seconds",
    example: 1800,
  })
  avgFocusSession: number;

  @ApiProperty({
    description: "Total number of habit completions in the date range",
    example: 42,
  })
  habitsCompletedCount: number;

  @ApiProperty({
    description: "Top habit by completions in the date range",
    type: TopHabitDto,
    required: false,
  })
  topHabit: TopHabitDto | null;

  @ApiProperty({
    description: "Daily activity breakdown for the date range",
    type: [ActivityByDayDto],
  })
  activityByDay: ActivityByDayDto[];
}
