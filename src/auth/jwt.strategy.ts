// import { Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { Strategy, ExtractJwt } from 'passport-jwt';
// import { PrismaService } from '../prisma/prisma.service';

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//   constructor(private prisma: PrismaService) {
//     super({
//       jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//       ignoreExpiration: false,
//       secretOrKey: process.env.JWT_SECRET || 'chave_secreta',
//     });
//   }

//   async validate(payload) {
//     // Busca o usuário completo no banco
//     const user = await this.prisma.user.findUnique({
//       where: { id: payload.sub },
//     });

//     if (!user) return null;

//     // Retorna objeto que será setado em request.user
//     return {
//       id: user.id,
//       email: user.email,
//       role: user.role,      
//       empresaId: user.empresaId,
//     };
//   }
// }
