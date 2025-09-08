import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PREMIUM_KEY } from "./premium.decorator";

@Injectable()
export class PremiumGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Check if the handler or class has premium metadata
    const isPremiumRequired = this.reflector.getAllAndOverride<boolean>(
      PREMIUM_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no premium metadata is set, allow pass-through
    if (!isPremiumRequired) {
      return true;
    }

    // Get the request object
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Check if user is authenticated
    if (!user) {
      throw new UnauthorizedException("User not authenticated");
    }

    // Check if user has premium access
    if (!user.isPremium) {
      throw new ForbiddenException("Premium subscription required");
    }

    return true;
  }
}
