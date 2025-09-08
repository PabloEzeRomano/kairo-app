import {
  Controller,
  Get,
  Post,
  Body,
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
import { FocusSessionsService } from "./focus-sessions.service";
import { CreateFocusSessionDto } from "./dto/create-focus-session.dto";
import { StopFocusSessionDto } from "./dto/stop-focus-session.dto";
import { FocusSessionFiltersDto } from "./dto/focus-session-filters.dto";
import { FocusSessionResponseDto } from "./dto/focus-session-response.dto";

@ApiTags("focus-sessions")
@Controller("focus-sessions")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class FocusSessionsController {
  constructor(private readonly focusSessionsService: FocusSessionsService) {}

  @Post("start")
  @ApiOperation({ summary: "Start a new focus session" })
  @ApiResponse({
    status: 201,
    description: "Focus session started successfully",
    type: FocusSessionResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request data",
  })
  @ApiResponse({
    status: 404,
    description: "Task not found (if taskId provided)",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to task",
  })
  startSession(
    @Body() createFocusSessionDto: CreateFocusSessionDto,
    @Request() req,
  ) {
    return this.focusSessionsService.startSession(
      createFocusSessionDto,
      req.user.id,
    );
  }

  @Post("stop")
  @ApiOperation({ summary: "Stop an active focus session" })
  @ApiResponse({
    status: 200,
    description: "Focus session stopped successfully",
    type: FocusSessionResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request data",
  })
  @ApiResponse({
    status: 404,
    description: "Focus session not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied or session already ended",
  })
  stopSession(
    @Body() stopFocusSessionDto: StopFocusSessionDto,
    @Request() req,
  ) {
    return this.focusSessionsService.stopSession(
      stopFocusSessionDto,
      req.user.id,
    );
  }

  @Get()
  @ApiOperation({ summary: "Get focus sessions for current user" })
  @ApiQuery({
    name: "from",
    required: false,
    description: "Start date filter (ISO string)",
    example: "2023-12-01T00:00:00.000Z",
  })
  @ApiQuery({
    name: "to",
    required: false,
    description: "End date filter (ISO string)",
    example: "2023-12-31T23:59:59.999Z",
  })
  @ApiResponse({
    status: 200,
    description: "Focus sessions retrieved successfully",
    type: [FocusSessionResponseDto],
  })
  getSessions(@Query() filters: FocusSessionFiltersDto, @Request() req) {
    return this.focusSessionsService.getSessions(req.user.id, filters);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a specific focus session by ID" })
  @ApiResponse({
    status: 200,
    description: "Focus session retrieved successfully",
    type: FocusSessionResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Focus session not found",
  })
  @ApiResponse({
    status: 403,
    description: "Access denied to this focus session",
  })
  getSessionById(@Request() req, @Body() body: { id: string }) {
    return this.focusSessionsService.getSessionById(body.id, req.user.id);
  }
}
