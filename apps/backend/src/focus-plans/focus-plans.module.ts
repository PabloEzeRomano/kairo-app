import { Module } from "@nestjs/common";
import { PrismaModule } from "../common/prisma/prisma.module";
import { FocusSessionsModule } from "../focus-sessions/focus-sessions.module";
import { FocusPlansService } from "./focus-plans.service";
import { FocusPlansController } from "./focus-plans.controller";

@Module({
  imports: [PrismaModule, FocusSessionsModule],
  providers: [FocusPlansService],
  controllers: [FocusPlansController],
  exports: [FocusPlansService],
})
export class FocusPlansModule {}
