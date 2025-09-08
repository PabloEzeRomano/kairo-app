import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNumber, IsOptional, Min } from "class-validator";

export class CreateRewardDto {
  @ApiProperty({
    description: "Title of the reward",
    example: "Completed 7-day streak",
    maxLength: 200,
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: "Points earned for this reward",
    example: 100,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  points: number;

  @ApiProperty({
    description: "Optional metadata for the reward",
    example: { category: "streak", milestone: "7-days" },
    required: false,
  })
  @IsOptional()
  meta?: any;
}
