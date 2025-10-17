import { IsEmail, IsEnum, IsString } from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";
import { UserRole } from '@prisma/client';

// export enum InviteRoles {
//   common = 'common',
//   evaluator = 'evaluator',
//   manager = 'manager',
// }

export class InviteDto {
  @ApiProperty({ description: 'Email do usuário a ser convidado', example: 'joaquim@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Tipo de usuário a ser convidado', enum: UserRole, example: UserRole.COMMON })
  @IsEnum(UserRole)
  role: UserRole;
}