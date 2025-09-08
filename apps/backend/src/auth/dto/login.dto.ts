import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength } from "class-validator";

export class LoginDto {
  @ApiProperty({
    description: "User email address",
    example: "test@kairo.app",
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: "User password",
    example: "kairo123",
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password: string;
}
