import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './auth.decorator';
import { UserRole } from '@prisma/client';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = new Logger(RolesGuard.name);

  constructor(private readonly reflector: Reflector) { }


  canActivate(context: ExecutionContext): boolean {
    try {
      const requiredRoles =
        this.reflector.get<UserRole[]>(ROLES_KEY, context.getHandler()) ||
        this.reflector.get<UserRole[]>(ROLES_KEY, context.getClass());

      if (!requiredRoles || requiredRoles.length === 0) {
        // Nenhuma role exigida, acesso liberado
        return true;
      }

      const request = context.switchToHttp().getRequest();
      const user = request.user;

      if (!user) {
        this.logger.warn('Requisição sem usuário autenticado');
        throw new ForbiddenException('Acesso negado: usuário não autenticado');
      }

      if (!requiredRoles.includes(user.role)) {
        this.logger.warn(
          `Acesso negado: usuário do tipo "${user.UserRole}" tentou acessar recurso que exige ${requiredRoles.join(
            ', ',
          )}`,
        );
        throw new ForbiddenException(
          'Você não tem permissão para acessar este recurso',
        );
      }

      return true;
    } catch (error) {
      this.logger.error(
        `Erro no guard de roles: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }
}
