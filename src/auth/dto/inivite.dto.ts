import { IsEmail, IsEnum, IsString } from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";
import { UserRole } from '@prisma/client';

export enum InviteRoles {
  common = 'common',
  evaluator = 'evaluator',
  manager = 'manager',
}

export class InviteDto {
  @ApiProperty({ description: 'Email do usuário a ser convidado', example: 'joaquim@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Tipo de usuário a ser convidado', enum: InviteRoles, example: InviteRoles.common })
  @IsEnum(UserRole)
  role: UserRole;

  // @IsString()
  // @ApiProperty({ description: 'id da empresa', example: '7f80289d-658d-4a91-9de7-82e91fff8fce'})
  // companyId: string;
}