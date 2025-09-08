import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsDateString } from "class-validator";

export class AnalyticsFiltersDto {
  @ApiProperty({
    description: "Start date for analytics (ISO string)",
    example: new Date().toISOString(),
    required: false,
  })
  @IsOptional()
  @IsDateString()
  from?: string;

  @ApiProperty({
    description: "End date for analytics (ISO string)",
    example: new Date().toISOString(),
    required: false,
  })
  @IsOptional()
  @IsDateString()
  to?: string;
}
