import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  Min,
  MaxLength,
  Max,
} from "class-validator";
import { HabitFrequency } from "@prisma/client";

export class CreateHabitDto {
  @ApiProperty({
    description: "Title of the habit",
    example: "Drink 8 glasses of water",
    maxLength: 200,
  })
  @IsString()
  @MaxLength(200)
  title: string;

  @ApiProperty({
    description: "Optional description of the habit",
    example: "Stay hydrated throughout the day",
    required: false,
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @ApiProperty({
    description: "Frequency of the habit",
    enum: HabitFrequency,
    example: HabitFrequency.DAILY,
  })
  @IsEnum(HabitFrequency)
  frequency: HabitFrequency;

  @ApiProperty({
    description: "Number of times per week (required for CUSTOM frequency)",
    example: 3,
    required: false,
    minimum: 1,
    maximum: 7,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(7)
  timesPerWeek?: number;
}
