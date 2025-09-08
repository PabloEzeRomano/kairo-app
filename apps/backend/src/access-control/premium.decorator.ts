import { SetMetadata, UseGuards, applyDecorators } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { PremiumGuard } from "./premium.guard";

export const PREMIUM_KEY = "premium";

/**
 * Decorator that marks a route as requiring premium access.
 * Automatically applies JWT authentication and premium validation guards.
 */
export const PremiumOnly = () =>
  applyDecorators(
    SetMetadata(PREMIUM_KEY, true),
    UseGuards(JwtAuthGuard, PremiumGuard),
  );
