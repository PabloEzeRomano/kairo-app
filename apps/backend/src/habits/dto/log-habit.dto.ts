import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsDateString } from "class-validator";

export class LogHabitDto {
  @ApiProperty({
    description: "Date to log the habit (defaults to today)",
    example: "2023-12-01T00:00:00.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  date?: string;
}
