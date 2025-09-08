import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./common/prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { TasksModule } from "./tasks/tasks.module";
import { OpenaiModule } from "./openai/openai.module";
import { FocusSessionsModule } from "./focus-sessions/focus-sessions.module";
import { FocusPlansModule } from "./focus-plans/focus-plans.module";
import { HabitsModule } from "./habits/habits.module";
import { RewardsModule } from "./rewards/rewards.module";
import { AnalyticsModule } from "./analytics/analytics.module";
import { AccessControlModule } from "./access-control/access-control.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    TasksModule,
    OpenaiModule,
    FocusSessionsModule,
    FocusPlansModule,
    HabitsModule,
    RewardsModule,
    AnalyticsModule,
    AccessControlModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
