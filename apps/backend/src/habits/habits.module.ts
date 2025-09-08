import { Module } from "@nestjs/common";
import { HabitsService } from "./habits.service";
import { HabitsController } from "./habits.controller";
import { PrismaModule } from "../common/prisma/prisma.module";
import { RewardsModule } from "../rewards/rewards.module";

@Module({
  imports: [PrismaModule, RewardsModule],
  controllers: [HabitsController],
  providers: [HabitsService],
  exports: [HabitsService],
})
export class HabitsModule {}
