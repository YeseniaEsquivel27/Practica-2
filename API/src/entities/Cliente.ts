import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { EquipoCliente } from "./EquipoCliente";
import { OrdenServicio } from "./OrdenServicio";

@Entity({ name: "tbClientes" })
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: false, unique: true })
  identificacion: string;

  @Column({ length: 150, nullable: false })
  nombre: string;

  @Column({ length: 30, nullable: false })
  telefono: string;

  @Column({ length: 100, nullable: false })
  email: string;

  @Column({ length: 255, nullable: false })
  direccion: string;

  @Column({ default: true, nullable: false })
  activo: boolean;

  @OneToMany(() => EquipoCliente, (equipo) => equipo.cliente)
  equipos: EquipoCliente[];

  @OneToMany(() => OrdenServicio, (orden) => orden.cliente)
  ordenesServicio: OrdenServicio[];
}
