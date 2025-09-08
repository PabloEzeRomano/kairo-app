import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean } from "class-validator";

export class ToggleTaskDto {
  @ApiProperty({
    description: "Task completion status",
    example: true,
    required: true,
  })
  @IsBoolean()
  completed: boolean;
}
