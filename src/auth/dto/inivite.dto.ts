import { IsEmail, IsEnum } from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";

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
  @IsEnum(InviteRoles)
  role: InviteRoles;
}