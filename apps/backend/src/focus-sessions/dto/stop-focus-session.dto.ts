import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsUUID } from "class-validator";

export class StopFocusSessionDto {
  @ApiProperty({
    description: "ID of the focus session to stop",
    example: "clx1234567890abcdef",
  })
  @IsString()
  @IsUUID()
  sessionId: string;
}
