import { ApiProperty } from "@nestjs/swagger";

export class FocusPlanResponseDto {
  @ApiProperty({
    description: "Focus plan ID",
    example: "cmf5nxxyo000bu0c711kk60wm",
  })
  id: string;

  @ApiProperty({
    description: "User ID who owns this focus plan",
    example: "cmf5nxxyo000bu0c711kk60wm",
  })
  userId: string;

  @ApiProperty({
    description: "Task ID associated with this focus plan",
    example: "cmf5nxxyo000bu0c711kk60wm",
    required: false,
  })
  taskId?: string;

  @ApiProperty({
    description: "Scheduled start time for the focus session",
    example: "2023-12-25T14:00:00.000Z",
  })
  startAt: Date;

  @ApiProperty({
    description: "Duration of the focus session in seconds",
    example: 1800,
  })
  durationSec: number;

  @ApiProperty({
    description: "Optional note for the focus plan",
    example: "Deep work on project documentation",
    required: false,
  })
  note?: string;

  @ApiProperty({
    description: "Focus plan creation date",
    example: "2023-12-25T10:00:00.000Z",
  })
  createdAt: Date;
}
