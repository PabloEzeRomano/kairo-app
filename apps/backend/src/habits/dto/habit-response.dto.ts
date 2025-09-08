import { ApiProperty } from "@nestjs/swagger";
import { HabitFrequency } from "@prisma/client";

export class HabitResponseDto {
  @ApiProperty({
    description: "Unique identifier for the habit",
    example: "clx1234567890abcdef",
  })
  id: string;

  @ApiProperty({
    description: "User ID who owns this habit",
    example: "clx1234567890abcdef",
  })
  userId: string;

  @ApiProperty({
    description: "Title of the habit",
    example: "Drink 8 glasses of water",
  })
  title: string;

  @ApiProperty({
    description: "Description of the habit",
    example: "Stay hydrated throughout the day",
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: "Frequency of the habit",
    enum: HabitFrequency,
    example: HabitFrequency.DAILY,
  })
  frequency: HabitFrequency;

  @ApiProperty({
    description: "Number of times per week (for CUSTOM frequency)",
    example: 3,
    required: false,
  })
  timesPerWeek?: number;

  @ApiProperty({
    description: "When the habit was created",
    example: "2023-12-01T10:00:00.000Z",
  })
  createdAt: Date;

  @ApiProperty({
    description: "When the habit was last updated",
    example: "2023-12-01T10:00:00.000Z",
  })
  updatedAt: Date;
}
