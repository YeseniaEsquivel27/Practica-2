import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';
import { OrdenServicio } from '../models/orden-servicio.model';

@Injectable({
  providedIn: 'root',
})
export class OrdenServicioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}${environment.endpoints.ordenes}`;

  getOrdenes(): Observable<OrdenServicio[]> {
    return this.http.get<OrdenServicio[]>(this.apiUrl);
  }

  getOrdenById(id: number): Observable<OrdenServicio> {
    return this.http.get<OrdenServicio>(`${this.apiUrl}/${id}`);
  }

  createOrden(orden: OrdenServicio): Observable<OrdenServicio> {
    return this.http.post<OrdenServicio>(this.apiUrl, orden);
  }

  modificarOrden(orden: OrdenServicio): Observable<OrdenServicio> {
    return this.http.patch<OrdenServicio>(`${this.apiUrl}/${orden.id}`, orden);
  }

  eliminarOrden(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
