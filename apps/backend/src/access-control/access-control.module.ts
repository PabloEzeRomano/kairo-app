import { Module } from "@nestjs/common";
import { PremiumGuard } from "./premium.guard";

@Module({
  providers: [PremiumGuard],
  exports: [PremiumGuard],
})
export class AccessControlModule {}
