import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/authServices';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token && token.trim() !== '') {
    req = req.clone({
      setHeaders: {
        token: token,
      },
    });
  }

  return next(req);
};

