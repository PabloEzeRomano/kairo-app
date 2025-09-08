import { Controller, Post, Body, UseGuards, Request } from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { OpenaiService } from "./openai.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@ApiTags("ai")
@Controller("ai")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OpenaiController {
  constructor(private readonly openaiService: OpenaiService) {}

  @Post("suggestions")
  @ApiOperation({ summary: "Generate task suggestions based on user input" })
  @ApiResponse({
    status: 200,
    description: "Task suggestions generated successfully",
  })
  async generateSuggestions(
    @Body() body: { input: string },
    @Request() req,
  ): Promise<{ suggestions: string[] }> {
    const suggestions = await this.openaiService.generateTaskSuggestions(
      body.input,
      req.user.isPremium,
    );
    return { suggestions };
  }

  @Post("analyze")
  @ApiOperation({ summary: "Analyze a task and provide insights" })
  @ApiResponse({ status: 200, description: "Task analyzed successfully" })
  async analyzeTask(@Body() body: { description: string }): Promise<{
    priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    estimatedTime: string;
    suggestions: string[];
  }> {
    return this.openaiService.analyzeTask(body.description);
  }
}
