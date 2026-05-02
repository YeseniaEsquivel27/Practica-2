import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { EstadoEquipo } from "../enums/enums";
import { Cliente } from "./Cliente";
import { OrdenServicio } from "./OrdenServicio";

@Entity({ name: "tbEquiposCliente" })
export class EquipoCliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  clienteId: number;

  @Column({ length: 100, nullable: false })
  tipoEquipo: string;

  @Column({ length: 100, nullable: false })
  marca: string;

  @Column({ length: 100, nullable: false })
  modelo: string;

  @Column({ length: 100, nullable: false })
  serie: string;

  @Column({ length: 500, nullable: true, default: null })
  descripcionFalla: string;

  @Column({ type: "date", nullable: false })
  fechaIngreso: string;

  @Column({ default: true, nullable: false })
  activo: boolean;

  @Column({
    type: "enum",
    enum: EstadoEquipo,
    nullable: false,
    default: EstadoEquipo.RECIBIDO,
  })
  estadoEquipo: EstadoEquipo;

  @ManyToOne(() => Cliente, (cliente) => cliente.equipos, { nullable: false })
  @JoinColumn({ name: "clienteId" })
  cliente: Cliente;

  @OneToMany(() => OrdenServicio, (orden) => orden.equipoCliente)
  ordenesServicio: OrdenServicio[];
}
