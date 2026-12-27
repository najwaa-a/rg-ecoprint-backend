import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { verifyJwt } from './jwt.helper';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers?.authorization as string | undefined;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token tidak ditemukan.');
    }

    const token = authHeader.slice(7);
    try {
      const secret = process.env.JWT_SECRET || 'rahasia_jwt_rg_ecoprint_2026';
      const payload = verifyJwt(token, secret);
      request.user = { userId: payload.sub, email: payload.email };
      return true;
    } catch {
      throw new UnauthorizedException('Token tidak valid atau kadaluarsa.');
    }
  }
}