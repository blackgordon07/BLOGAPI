import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
// import { Observable } from 'rxjs';

interface AuthRequest extends Request {
  user: {
    sub: string;
    email: string;
    isAdmin: boolean;
  };
}

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const user = request.user;

    if (!user || !user.isAdmin) {
      throw new ForbiddenException('Admin only');
    }

    return true;
  }
}
