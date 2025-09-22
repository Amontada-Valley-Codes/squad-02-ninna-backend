import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') implements CanActivate {
  constructor(private jwtService: JwtService) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      throw new ForbiddenException('Usuário não autenticado');
    }

    const [bearer, token] = authHeader.split(' ');

    if (bearer !== 'Bearer' || !token) {
      throw new ForbiddenException('Token inválido');
    }

    try {
      // ⚠️ Decodifica o token e garante que request.user exista
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET || 'chave_secreta',
      });

      request.user = {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
        empresaId: decoded.empresaId,
      };

      // ⚠️ Também chama o AuthGuard do Passport para integração
      return (await super.canActivate(context)) as boolean;
    } catch (err) {
      throw new ForbiddenException('Token inválido ou expirado');
    }
  }
}
