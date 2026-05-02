export enum UserRole {
  ADMIN = "admin",
  TECNICO = "tecnico",
}

export enum EstadoEquipo {
  RECIBIDO = "recibido",
  DIAGNOSTICO = "diagnostico",
  REPARACION = "reparacion",
  ENTREGADO = "entregado",
}

export enum EstadoOrden {
  PENDIENTE = "pendiente",
  PROCESO = "proceso",
  FINALIZADO = "finalizado",
}

export enum PrioridadOrden {
  BAJA = "baja",
  MEDIA = "media",
  ALTA = "alta",
}
