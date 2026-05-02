import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import * as bcrypt from "bcryptjs";
import { UserRole } from "../enums/enums";
import { OrdenServicio } from "./OrdenServicio";

@Entity({ name: "tbUsuarios" })
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false, unique: true })
  username: string;

  @Column({ length: 100, nullable: false })
  password: string;

  @Column({
    type: "enum",
    enum: UserRole,
    nullable: false,
    default: UserRole.TECNICO,
  })
  role: UserRole;

  @Column({ default: true, nullable: false })
  activo: boolean;

  @OneToMany(() => OrdenServicio, (orden) => orden.tecnico)
  ordenesAsignadas: OrdenServicio[];

  @OneToMany(() => OrdenServicio, (orden) => orden.creador)
  ordenesCreadas: OrdenServicio[];

  hashPassword(): void {
    const saltRounds = bcrypt.genSaltSync(10);
    this.password = bcrypt.hashSync(this.password, saltRounds);
  }

  checkPassword(unhashedPassword: string): boolean {
    return bcrypt.compareSync(unhashedPassword, this.password);
  }
}
