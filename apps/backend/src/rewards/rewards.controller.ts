import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { PremiumOnly } from "../access-control/premium.decorator";
import { RewardsService } from "./rewards.service";
import { CreateRewardDto } from "./dto/create-reward.dto";
import { RewardResponseDto } from "./dto/reward-response.dto";

@ApiTags("rewards")
@Controller("rewards")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class RewardsController {
  constructor(private readonly rewardsService: RewardsService) {}

  @Get()
  @ApiOperation({ summary: "Get all rewards for current user" })
  @ApiResponse({
    status: 200,
    description: "Rewards retrieved successfully",
    type: [RewardResponseDto],
  })
  getRewards(@Request() req) {
    return this.rewardsService.getRewards(req.user.id);
  }

  @Post()
  @PremiumOnly()
  @ApiOperation({ summary: "Create a new reward (Premium only)" })
  @ApiResponse({
    status: 201,
    description: "Reward created successfully",
    type: RewardResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request data",
  })
  @ApiResponse({
    status: 403,
    description: "Premium subscription required",
  })
  createReward(@Body() createRewardDto: CreateRewardDto, @Request() req) {
    return this.rewardsService.createReward(createRewardDto, req.user.id);
  }

  @Get("stats")
  @ApiOperation({ summary: "Get reward statistics for current user" })
  @ApiResponse({
    status: 200,
    description: "Reward statistics retrieved successfully",
    schema: {
      type: "object",
      properties: {
        totalRewards: { type: "number" },
        totalPoints: { type: "number" },
        averagePoints: { type: "number" },
        recentRewards: {
          type: "array",
          items: { $ref: "#/components/schemas/RewardResponseDto" },
        },
      },
    },
  })
  getRewardStats(@Request() req) {
    return this.rewardsService.getRewardStats(req.user.id);
  }
}
