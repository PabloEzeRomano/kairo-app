import { CreateUserDto, UpdateUserDto, User, UserProfile } from "@kairo/shared";
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { PremiumOnly } from "../access-control/premium.decorator";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { UserProfileResponseDto } from "./dto/user-profile-response.dto";
import { UserResponseDto } from "./dto/user-response.dto";
import { UsersService } from "./users.service";

@ApiTags("users")
@Controller("users")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: "Create a new user" })
  @ApiResponse({
    status: 201,
    description: "User created successfully",
    type: UserResponseDto,
  })
  create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all users" })
  @ApiResponse({
    status: 200,
    description: "Users retrieved successfully",
    type: [UserResponseDto],
  })
  findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Get("profile")
  @ApiOperation({ summary: "Get current user profile with stats" })
  @ApiResponse({
    status: 200,
    description: "User profile retrieved successfully",
    type: UserProfileResponseDto,
  })
  getProfile(@Request() req): Promise<UserProfile> {
    return this.usersService.getUserProfile(req.user.id);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get user by ID" })
  @ApiResponse({
    status: 200,
    description: "User retrieved successfully",
    type: UserResponseDto,
  })
  findOne(@Param("id") id: string): Promise<Omit<User, "password">> {
    return this.usersService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update user" })
  @ApiResponse({
    status: 200,
    description: "User updated successfully",
    type: UserResponseDto,
  })
  update(
    @Param("id") id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<User> {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete user" })
  @ApiResponse({ status: 200, description: "User deleted successfully" })
  remove(@Param("id") id: string): Promise<void> {
    return this.usersService.remove(id);
  }

  @Get("premium/analytics")
  @PremiumOnly()
  @ApiOperation({ summary: "Get premium analytics (Premium only)" })
  @ApiResponse({
    status: 200,
    description: "Premium analytics retrieved successfully",
    schema: {
      type: "object",
      properties: {
        totalUsers: { type: "number" },
        premiumUsers: { type: "number" },
        conversionRate: { type: "number" },
        revenue: { type: "number" },
      },
    },
  })
  @ApiResponse({ status: 403, description: "Premium subscription required" })
  getPremiumAnalytics(@Request() req) {
    // This is a mock implementation - replace with actual analytics logic
    return {
      totalUsers: 1000,
      premiumUsers: 150,
      conversionRate: 15.0,
      revenue: 15000,
      message: `Analytics for user: ${req.user.email}`,
    };
  }
}
