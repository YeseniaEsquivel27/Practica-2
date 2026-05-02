import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { AuthService } from '../services/authServices';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token && token.trim() !== '') {
    req = req.clone({
      setHeaders: {
        token: token,
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(req).pipe(
    tap((event) => {
      if (event.type !== HttpEventType.Response) {
        return;
      }

      const refreshedToken = event.headers.get('token');
      if (refreshedToken) {
        authService.updateToken(refreshedToken);
      }
    }),
  );
};
