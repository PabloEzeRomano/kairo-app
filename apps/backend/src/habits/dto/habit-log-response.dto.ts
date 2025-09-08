import { ApiProperty } from "@nestjs/swagger";

export class HabitLogResponseDto {
  @ApiProperty({
    description: "Unique identifier for the habit log",
    example: "clx1234567890abcdef",
  })
  id: string;

  @ApiProperty({
    description: "ID of the habit this log belongs to",
    example: "clx1234567890abcdef",
  })
  habitId: string;

  @ApiProperty({
    description: "Date of the habit log",
    example: "2023-12-01T00:00:00.000Z",
  })
  date: Date;

  @ApiProperty({
    description: "Whether the habit was completed on this date",
    example: true,
  })
  completed: boolean;

  @ApiProperty({
    description: "When the log was created",
    example: "2023-12-01T10:00:00.000Z",
  })
  createdAt: Date;
}
