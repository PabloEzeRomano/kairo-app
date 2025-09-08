import { ApiProperty } from "@nestjs/swagger";

export class UserProfileResponseDto {
  @ApiProperty({
    description: "User ID",
    example: "123e4567-e89b-12d3-a456-426614174000",
  })
  id: string;

  @ApiProperty({ description: "User email", example: "user@example.com" })
  email: string;

  @ApiProperty({ description: "User name", example: "John Doe" })
  name: string;

  @ApiProperty({ description: "Premium status", example: false })
  isPremium: boolean;

  @ApiProperty({ description: "Total number of tasks", example: 10 })
  taskCount: number;

  @ApiProperty({ description: "Number of completed tasks", example: 7 })
  completedTaskCount: number;
}
