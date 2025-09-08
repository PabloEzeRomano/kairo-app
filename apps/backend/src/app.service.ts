// apps/backend/src/app.service.ts

import { Injectable } from "@nestjs/common";
import { PrismaService } from "./common/prisma/prisma.service";

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  getHealth() {
    console.log("Health check");
    return this.prisma.user.findMany();
  }
}
