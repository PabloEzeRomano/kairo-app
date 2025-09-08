import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class CreateFocusSessionDto {
  @ApiProperty({
    description: "Optional task ID to associate with the focus session",
    example: "clx1234567890abcdef",
    required: false,
  })
  @IsOptional()
  @IsString()
  @IsUUID()
  taskId?: string;

  @ApiProperty({
    description: "Optional notes for the focus session",
    example: "Working on the new feature implementation",
    required: false,
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
