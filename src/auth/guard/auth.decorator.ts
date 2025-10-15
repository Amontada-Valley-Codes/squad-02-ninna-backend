import { applyDecorators, createParamDecorator, ExecutionContext, SetMetadata, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
} from '@nestjs/swagger';
import { RolesGuard } from './roles.guard';
import { AuthGuard } from './auth.guard';
import { UserRole } from '@prisma/client';
import { ActiveUserGuard } from './active.user.guard';

export const ROLES_KEY = 'roles';



export function Auth(...roles: UserRole[]) {
  return applyDecorators(
    SetMetadata(ROLES_KEY, roles),
    UseGuards(AuthGuard, RolesGuard, ActiveUserGuard),
    ApiBearerAuth('JWT-auth'),
    ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' }),
    ApiForbiddenResponse({ description: 'Permissão insuficiente para acessar o recurso' }),
  );
}


export const User = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    if (!user) return null;

    return data ? user[data] : user; // se passar 'companyId' retorna só isso
  },
);