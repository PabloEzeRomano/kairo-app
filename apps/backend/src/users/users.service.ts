import * as bcrypt from "bcryptjs";
import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../common/prisma/prisma.service";
import { CreateUserDto, UpdateUserDto, User, UserProfile } from "@kairo/shared";

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    console.log("createUserDto", createUserDto);
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    return this.prisma.user.create({
      data: { ...createUserDto, password: hashedPassword },
    });
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        password: true,
        isPremium: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(id: string): Promise<Omit<User, "password"> | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        isPremium: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    const hashedPassword = await bcrypt.hash(updateUserDto.password, 10);

    return this.prisma.user.update({
      where: { id },
      data: { ...updateUserDto, password: hashedPassword },
      select: {
        id: true,
        email: true,
        name: true,
        password: true,
        isPremium: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.prisma.user.delete({
      where: { id },
    });
  }

  async getUserProfile(id: string): Promise<UserProfile> {
    const user = await this.findOne(id);

    const taskCount = await this.prisma.task.count({
      where: { userId: id },
    });

    const completedTaskCount = await this.prisma.task.count({
      where: { userId: id, completed: true },
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      isPremium: user.isPremium,
      taskCount,
      completedTaskCount,
    };
  }
}
