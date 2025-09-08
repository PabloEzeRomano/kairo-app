import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsBoolean } from "class-validator";

export class ActivateFocusPlanDto {
  @ApiProperty({
    description: "Whether to delete the plan after activation",
    example: true,
    required: false,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  deleteAfterActivation?: boolean;
}
