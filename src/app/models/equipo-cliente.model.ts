export interface EquipoCliente {
  id: number;
  clienteId: number;
  tipoEquipo: string;
  marca: string;
  modelo: string;
  serie: string;
  descripcionFalla: string;
  fechaIngreso: string;
  activo: boolean;
  estadoEquipo: string;
}
