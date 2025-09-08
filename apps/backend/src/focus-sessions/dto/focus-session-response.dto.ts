import { ApiProperty } from "@nestjs/swagger";

export class FocusSessionResponseDto {
  @ApiProperty({
    description: "Unique identifier for the focus session",
    example: "clx1234567890abcdef",
  })
  id: string;

  @ApiProperty({
    description: "User ID who owns this focus session",
    example: "clx1234567890abcdef",
  })
  userId: string;

  @ApiProperty({
    description: "Optional task ID associated with this session",
    example: "clx1234567890abcdef",
    required: false,
  })
  taskId?: string;

  @ApiProperty({
    description: "When the focus session started",
    example: "2023-12-01T10:00:00.000Z",
  })
  startedAt: Date;

  @ApiProperty({
    description: "When the focus session ended",
    example: "2023-12-01T10:25:00.000Z",
    required: false,
  })
  endedAt?: Date;

  @ApiProperty({
    description: "Duration of the session in seconds",
    example: 1500,
    required: false,
  })
  durationSec?: number;

  @ApiProperty({
    description: "Optional notes for the session",
    example: "Working on the new feature implementation",
    required: false,
  })
  notes?: string;

  @ApiProperty({
    description: "When the session was created",
    example: "2023-12-01T10:00:00.000Z",
  })
  createdAt: Date;

  @ApiProperty({
    description: "When the session was last updated",
    example: "2023-12-01T10:25:00.000Z",
  })
  updatedAt: Date;
}
