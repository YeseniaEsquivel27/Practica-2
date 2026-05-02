import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { EstadoOrden, PrioridadOrden } from "../enums/enums";
import { Cliente } from "./Cliente";
import { EquipoCliente } from "./EquipoCliente";
import { Usuario } from "./Usuario";

@Entity({ name: "tbOrdenesServicio" })
export class OrdenServicio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: false, unique: true })
  numeroOrden: string;

  @Column({ nullable: false })
  clienteId: number;

  @Column({ nullable: false })
  equipoClienteId: number;

  @Column({ nullable: false })
  tecnicoId: number;

  @Column({ nullable: false })
  creadoPor: number;

  @Column({ default: true, nullable: false })
  activo: boolean;

  @Column({
    type: "enum",
    enum: EstadoOrden,
    nullable: false,
    default: EstadoOrden.PENDIENTE,
  })
  estadoOrden: EstadoOrden;

  @Column({
    type: "enum",
    enum: PrioridadOrden,
    nullable: false,
    default: PrioridadOrden.MEDIA,
  })
  prioridad: PrioridadOrden;

  @Column({ type: "text", nullable: true })
  diagnostico: string;

  @Column({ type: "text", nullable: true })
  solucion: string;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  costoManoObra: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  costoRepuestos: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  total: number;

  @Column({ type: "datetime", nullable: false })
  fechaCreacion: string;

  @Column({ type: "datetime", nullable: true, default: null })
  fechaAsignacion: string;

  @Column({ type: "datetime", nullable: true, default: null })
  fechaFinalizacion: string;

  @ManyToOne(() => Cliente, (cliente) => cliente.ordenesServicio, { nullable: false })
  @JoinColumn({ name: "clienteId" })
  cliente: Cliente;

  @ManyToOne(() => EquipoCliente, (equipoCliente) => equipoCliente.ordenesServicio, {
    nullable: false,
  })
  @JoinColumn({ name: "equipoClienteId" })
  equipoCliente: EquipoCliente;

  @ManyToOne(() => Usuario, (usuario) => usuario.ordenesAsignadas, { nullable: false })
  @JoinColumn({ name: "tecnicoId" })
  tecnico: Usuario;

  @ManyToOne(() => Usuario, (usuario) => usuario.ordenesCreadas, { nullable: false })
  @JoinColumn({ name: "creadoPor" })
  creador: Usuario;
}
