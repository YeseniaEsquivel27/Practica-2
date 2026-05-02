export interface OrdenServicio {
  id: number;
  numeroOrden: string;
  clienteId: number;
  equipoClienteId: number;
  tecnicoId: number;
  creadoPor: number;
  activo: boolean;
  estadoOrden: string;
  prioridad: string;
  diagnostico: string;
  solucion: string;
  costoManoObra: number;
  costoRepuestos: number;
  total: number;
  fechaCreacion: string;
  fechaAsignacion: string;
  fechaFinalizacion: string;
}
