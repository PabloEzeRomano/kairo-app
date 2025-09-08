import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { FocusPlansService } from "./focus-plans.service";
import { CreateFocusPlanDto } from "./dto/create-focus-plan.dto";
import { FocusPlanFiltersDto } from "./dto/focus-plan-filters.dto";
import { ActivateFocusPlanDto } from "./dto/activate-focus-plan.dto";
import { FocusPlanResponseDto } from "./dto/focus-plan-response.dto";

@ApiTags("focus-plans")
@Controller("focus-plans")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class FocusPlansController {
  constructor(private readonly focusPlansService: FocusPlansService) {}

  @Post()
  @ApiOperation({
    summary: "Create a new focus plan",
    description:
      "Schedule a future focus session with optional task association and notes.",
  })
  @ApiResponse({
    status: 201,
    description: "Focus plan created successfully",
    type: FocusPlanResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request data or start time must be in the future",
  })
  @ApiResponse({
    status: 404,
    description: "Task not found (if taskId provided)",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to the specified task",
  })
  createFocusPlan(
    @Body() createFocusPlanDto: CreateFocusPlanDto,
    @Request() req,
  ) {
    return this.focusPlansService.createFocusPlan(
      createFocusPlanDto,
      req.user.id,
    );
  }

  @Get("upcoming")
  @ApiOperation({
    summary: "Get upcoming focus plans",
    description:
      "Retrieve focus plans within a date range. Defaults to next 7 days if no range specified.",
  })
  @ApiResponse({
    status: 200,
    description: "Focus plans retrieved successfully",
    type: [FocusPlanResponseDto],
  })
  @ApiQuery({
    name: "from",
    required: false,
    type: String,
    description: "Filter plans from this date (ISO string)",
    example: "2023-12-25T00:00:00.000Z",
  })
  @ApiQuery({
    name: "to",
    required: false,
    type: String,
    description: "Filter plans until this date (ISO string)",
    example: "2023-12-31T23:59:59.000Z",
  })
  getUpcomingPlans(@Request() req, @Query() filters: FocusPlanFiltersDto) {
    return this.focusPlansService.getUpcomingPlans(req.user.id, filters);
  }

  @Get(":id")
  @ApiOperation({
    summary: "Get a specific focus plan by ID",
    description: "Retrieve details of a specific focus plan.",
  })
  @ApiParam({ name: "id", description: "Focus plan ID" })
  @ApiResponse({
    status: 200,
    description: "Focus plan retrieved successfully",
    type: FocusPlanResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Focus plan not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this focus plan",
  })
  getFocusPlanById(@Param("id") id: string, @Request() req) {
    return this.focusPlansService.getFocusPlanById(id, req.user.id);
  }

  @Delete(":id")
  @ApiOperation({
    summary: "Delete a focus plan",
    description:
      "Permanently delete a focus plan. This action cannot be undone.",
  })
  @ApiParam({ name: "id", description: "Focus plan ID" })
  @ApiResponse({
    status: 200,
    description: "Focus plan deleted successfully",
  })
  @ApiResponse({
    status: 404,
    description: "Focus plan not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this focus plan",
  })
  deleteFocusPlan(@Param("id") id: string, @Request() req) {
    return this.focusPlansService.deleteFocusPlan(id, req.user.id);
  }

  @Post(":id/activate")
  @ApiOperation({
    summary: "Activate a focus plan",
    description:
      "Start a focus session immediately based on the plan. Optionally delete the plan after activation.",
  })
  @ApiParam({ name: "id", description: "Focus plan ID" })
  @ApiResponse({
    status: 200,
    description: "Focus plan activated successfully",
    schema: {
      type: "object",
      properties: {
        focusSession: {
          type: "object",
          description: "The created focus session",
        },
        planDeleted: {
          type: "boolean",
          description: "Whether the plan was deleted after activation",
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: "Focus plan not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this focus plan",
  })
  activateFocusPlan(
    @Param("id") id: string,
    @Body() activateDto: ActivateFocusPlanDto,
    @Request() req,
  ) {
    return this.focusPlansService.activateFocusPlan(
      id,
      req.user.id,
      activateDto,
    );
  }
}
