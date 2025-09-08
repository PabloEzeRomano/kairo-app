import { Injectable } from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { CreateRewardDto } from "./dto/create-reward.dto";
import { Reward } from "@prisma/client";

@Injectable()
export class RewardsService {
  constructor(private prisma: PrismaService) {}

  async createReward(
    createRewardDto: CreateRewardDto,
    userId: string,
  ): Promise<Reward> {
    return this.prisma.reward.create({
      data: {
        ...createRewardDto,
        userId,
      },
    });
  }

  async getRewards(userId: string): Promise<Reward[]> {
    return this.prisma.reward.findMany({
      where: { userId },
      orderBy: { earnedAt: "desc" },
    });
  }

  async getRewardStats(userId: string): Promise<{
    totalRewards: number;
    totalPoints: number;
    averagePoints: number;
    recentRewards: Reward[];
  }> {
    const rewards = await this.prisma.reward.findMany({
      where: { userId },
      orderBy: { earnedAt: "desc" },
    });

    const totalRewards = rewards.length;
    const totalPoints = rewards.reduce((sum, reward) => sum + reward.points, 0);
    const averagePoints = totalRewards > 0 ? totalPoints / totalRewards : 0;

    return {
      totalRewards,
      totalPoints,
      averagePoints: Math.round(averagePoints * 100) / 100,
      recentRewards: rewards.slice(0, 5), // Last 5 rewards
    };
  }
}
