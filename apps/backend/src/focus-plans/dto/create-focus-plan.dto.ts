import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsOptional,
  IsDateString,
  IsInt,
  Min,
  MaxLength,
} from "class-validator";

export class CreateFocusPlanDto {
  @ApiProperty({
    description: "Task ID to associate with this focus plan",
    example: "cmf5nxxyo000bu0c711kk60wm",
    required: false,
  })
  @IsOptional()
  @IsString()
  taskId?: string;

  @ApiProperty({
    description: "Scheduled start time for the focus session (ISO string)",
    example: "2023-12-25T14:00:00.000Z",
  })
  @IsDateString()
  startAt: string;

  @ApiProperty({
    description: "Duration of the focus session in seconds",
    example: 1800,
    minimum: 60,
  })
  @IsInt()
  @Min(60)
  durationSec: number;

  @ApiProperty({
    description: "Optional note for the focus plan",
    example: "Deep work on project documentation",
    required: false,
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}
