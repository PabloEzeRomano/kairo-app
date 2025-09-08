import { Module } from "@nestjs/common";
import { FocusSessionsService } from "./focus-sessions.service";
import { FocusSessionsController } from "./focus-sessions.controller";
import { PrismaModule } from "../common/prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [FocusSessionsController],
  providers: [FocusSessionsService],
  exports: [FocusSessionsService],
})
export class FocusSessionsModule {}
