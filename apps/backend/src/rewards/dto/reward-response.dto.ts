import { ApiProperty } from "@nestjs/swagger";

export class RewardResponseDto {
  @ApiProperty({
    description: "Unique identifier for the reward",
    example: "clx1234567890abcdef",
  })
  id: string;

  @ApiProperty({
    description: "User ID who earned this reward",
    example: "clx1234567890abcdef",
  })
  userId: string;

  @ApiProperty({
    description: "Title of the reward",
    example: "Completed 7-day streak",
  })
  title: string;

  @ApiProperty({
    description: "Points earned for this reward",
    example: 100,
  })
  points: number;

  @ApiProperty({
    description: "When the reward was earned",
    example: "2023-12-01T10:00:00.000Z",
  })
  earnedAt: Date;

  @ApiProperty({
    description: "Optional metadata for the reward",
    example: { category: "streak", milestone: "7-days" },
    required: false,
  })
  meta?: any;

  @ApiProperty({
    description: "When the reward was created",
    example: "2023-12-01T10:00:00.000Z",
  })
  createdAt: Date;
}
