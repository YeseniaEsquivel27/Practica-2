import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'listaClientes',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/clientes/lista-cliente/lista-cliente').then((m) => m.ListaCliente),
  },
  {
    path: 'listaEquipos',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/equipos/lista-equipo/lista-equipo').then((m) => m.ListaEquipo),
  },
  {
    path: 'listaOrdenes',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/ordenes/lista-orden/lista-orden').then((m) => m.ListaOrden),
  },
  {
    path: 'listaUsuarios',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/usuarios/lista-usuario/lista-usuario').then((m) => m.ListaUsuario),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
