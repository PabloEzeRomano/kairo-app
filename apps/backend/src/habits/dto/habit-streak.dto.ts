import { ApiProperty } from "@nestjs/swagger";

export class HabitStreakDto {
  @ApiProperty({
    description: "Current consecutive streak of completed days",
    example: 7,
  })
  currentStreak: number;

  @ApiProperty({
    description: "Best historical streak of consecutive completed days",
    example: 15,
  })
  bestStreak: number;

  @ApiProperty({
    description: "Date of the last completed day (ISO string)",
    example: "2023-12-25T00:00:00.000Z",
    required: false,
  })
  lastCompletedDate?: string;
}
