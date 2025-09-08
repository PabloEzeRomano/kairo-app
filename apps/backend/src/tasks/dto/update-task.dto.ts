import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsOptional,
  IsEnum,
  IsDateString,
  IsBoolean,
  MinLength,
  MaxLength,
} from "class-validator";
import { TaskPriority } from "./task-response.dto";

export class UpdateTaskDto {
  @ApiProperty({
    description: "Task title",
    example: "Complete project documentation",
    required: false,
    minLength: 1,
    maxLength: 200,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title?: string;

  @ApiProperty({
    description: "Task description",
    example: "Write comprehensive documentation for the new feature",
    required: false,
    maxLength: 1000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiProperty({
    description: "Task completion status",
    example: false,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @ApiProperty({
    description: "Task priority level",
    enum: TaskPriority,
    example: TaskPriority.MEDIUM,
    required: false,
  })
  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;

  @ApiProperty({
    description: "Task due date",
    example: "2023-12-31T23:59:59.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  dueDate?: Date;
}
