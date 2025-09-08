import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsDateString } from "class-validator";

export class FocusPlanFiltersDto {
  @ApiProperty({
    description: "Filter plans from this date (ISO string)",
    example: "2023-12-25T00:00:00.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  from?: string;

  @ApiProperty({
    description: "Filter plans until this date (ISO string)",
    example: "2023-12-31T23:59:59.000Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  to?: string;
}
