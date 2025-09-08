import {
  Controller,
  Get,
  Query,
  UseGuards,
  Request,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { PremiumOnly } from "../access-control/premium.decorator";
import { AnalyticsService } from "./analytics.service";
import { AnalyticsFiltersDto } from "./dto/analytics-filters.dto";
import { AnalyticsOverviewDto } from "./dto/analytics-overview.dto";

@ApiTags("analytics")
@Controller("analytics")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get("overview")
  @PremiumOnly()
  @ApiOperation({
    summary: "Get personal productivity overview",
    description: "Get comprehensive analytics about tasks, focus sessions, and habits. Premium feature - requires premium subscription.",
  })
  @ApiResponse({
    status: 200,
    description: "Analytics overview retrieved successfully",
    type: AnalyticsOverviewDto,
  })
  @ApiResponse({
    status: 401,
    description: "Unauthorized - invalid or missing JWT token",
  })
  @ApiResponse({
    status: 403,
    description: "Forbidden - premium subscription required",
  })
  @ApiQuery({
    name: "from",
    required: false,
    type: String,
    description: "Start date for analytics (ISO string). Defaults to 14 days ago.",
    example: new Date(new Date().setDate(new Date().getDate() - 14)).toISOString(),
  })
  @ApiQuery({
    name: "to",
    required: false,
    type: String,
    description: "End date for analytics (ISO string). Defaults to now.",
    example: new Date().toISOString(),
  })
  getOverview(
    @Request() req,
    @Query() filters: AnalyticsFiltersDto,
  ): Promise<AnalyticsOverviewDto> {
    return this.analyticsService.getOverview(req.user.id, filters);
  }
}
