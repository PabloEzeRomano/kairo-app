import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsDateString } from "class-validator";

export class FocusSessionFiltersDto {
  @ApiProperty({
    description: "Start date for filtering sessions (ISO string)",
    example: "2023-12-01T00:00:00.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  from?: string;

  @ApiProperty({
    description: "End date for filtering sessions (ISO string)",
    example: "2023-12-31T23:59:59.999Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  to?: string;
}
