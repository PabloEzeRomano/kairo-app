import { ApiProperty } from "@nestjs/swagger";

export enum TaskPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

export class TaskResponseDto {
  @ApiProperty({
    description: "Task ID",
    example: "123e4567-e89b-12d3-a456-426614174000",
  })
  id: string;

  @ApiProperty({
    description: "Task title",
    example: "Complete project documentation",
  })
  title: string;

  @ApiProperty({
    description: "Task description",
    example: "Write comprehensive documentation for the new feature",
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: "Task completion status",
    example: false,
  })
  completed: boolean;

  @ApiProperty({
    description: "Task priority level",
    enum: TaskPriority,
    example: TaskPriority.MEDIUM,
  })
  priority: TaskPriority;

  @ApiProperty({
    description: "Task due date",
    example: "2023-12-31T23:59:59.000Z",
    required: false,
  })
  dueDate?: Date;

  @ApiProperty({
    description: "User ID who owns this task",
    example: "123e4567-e89b-12d3-a456-426614174000",
  })
  userId: string;

  @ApiProperty({
    description: "Task creation date",
    example: "2023-01-01T00:00:00.000Z",
  })
  createdAt: Date;

  @ApiProperty({
    description: "Task last update date",
    example: "2023-01-01T00:00:00.000Z",
  })
  updatedAt: Date;
}
