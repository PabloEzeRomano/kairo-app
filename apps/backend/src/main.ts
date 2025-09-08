import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle("Kairo API")
    .setDescription(
      `
      Productivity Assistant API for task management, habit tracking, and focus sessions.

      Authentication

      This API uses JWT Bearer tokens for authentication. To get a token:

      1. Register a new user: \`POST /auth/register\`
      2. Login with credentials: \`POST /auth/login\`
      3. Use the returned \`accessToken\` in the Authorization header: \`Bearer <token>\`

      Test User

      You can use the seeded test user:
      - Free User
      - Email: test@kairo.app
      - Password: kairo123

      - Premium User
      - Email: premium@kairo.app
      - Password: premium123

      Premium Features

      Some endpoints require a premium subscription. Look for the 🔒 icon in the documentation.
    `,
    )
    .setVersion("1.0")
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Enter JWT token",
        in: "header",
      },
      "JWT-auth", // This name here is important for matching up with @ApiBearerAuth() in your controller!
    )
    .addTag("auth", "Authentication endpoints")
    .addTag("users", "User management")
    .addTag("tasks", "Task management")
    .addTag("habits", "Habit tracking")
    .addTag("focus-sessions", "Focus session management")
    .addTag("rewards", "Reward system")
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
