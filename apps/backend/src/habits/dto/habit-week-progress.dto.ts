import { ApiProperty } from "@nestjs/swagger";

export class DayProgressDto {
  @ApiProperty({
    description: "Date in YYYY-MM-DD format",
    example: "2023-12-25",
  })
  date: string;

  @ApiProperty({
    description: "Whether the habit was completed on this day",
    example: true,
  })
  completed: boolean;
}

export class HabitWeekProgressDto {
  @ApiProperty({
    description: "Start date of the week (Monday)",
    example: "2023-12-25",
  })
  weekStart: string;

  @ApiProperty({
    description: "End date of the week (Sunday)",
    example: "2023-12-31",
  })
  weekEnd: string;

  @ApiProperty({
    description: "Array of 7 days with completion status",
    type: [DayProgressDto],
  })
  days: DayProgressDto[];

  @ApiProperty({
    description: "Total completions in this week",
    example: 5,
  })
  totalCompletions: number;

  @ApiProperty({
    description: "Completion rate for this week (0-100)",
    example: 71.43,
  })
  completionRate: number;
}
