import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';
import { EquipoCliente } from '../models/equipo-cliente.model';

@Injectable({
  providedIn: 'root',
})
export class EquipoClienteService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}${environment.endpoints.equipos}`;

  getEquipos(): Observable<EquipoCliente[]> {
    return this.http.get<EquipoCliente[]>(this.apiUrl);
  }

  getEquipoById(id: number): Observable<EquipoCliente> {
    return this.http.get<EquipoCliente>(`${this.apiUrl}/${id}`);
  }

  createEquipo(equipo: EquipoCliente): Observable<EquipoCliente> {
    return this.http.post<EquipoCliente>(this.apiUrl, equipo);
  }

  modificarEquipo(equipo: EquipoCliente): Observable<EquipoCliente> {
    return this.http.patch<EquipoCliente>(`${this.apiUrl}/${equipo.id}`, equipo);
  }

  eliminarEquipo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
