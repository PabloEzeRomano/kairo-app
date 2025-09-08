import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsBoolean, IsEnum, IsDateString } from "class-validator";
import { TaskPriority } from "./task-response.dto";

export class DateRangeDto {
  @ApiProperty({
    description: "Start date for filtering",
    example: "2023-01-01T00:00:00.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  from?: Date;

  @ApiProperty({
    description: "End date for filtering",
    example: "2023-12-31T23:59:59.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  to?: Date;
}

export class TaskFiltersDto {
  @ApiProperty({
    description: "Filter by completion status",
    example: false,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @ApiProperty({
    description: "Filter by priority level",
    enum: TaskPriority,
    example: TaskPriority.HIGH,
    required: false,
  })
  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;

  @ApiProperty({
    description: "Filter by due date range",
    type: DateRangeDto,
    required: false,
  })
  @IsOptional()
  dueDate?: DateRangeDto;
}
