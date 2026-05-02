import "reflect-metadata";
import "dotenv/config";
import path from "path";
import { DataSource } from "typeorm";
import { Usuario } from "./entities/Usuario";
import { Cliente } from "./entities/Cliente";
import { EquipoCliente } from "./entities/EquipoCliente";
import { OrdenServicio } from "./entities/OrdenServicio";

const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = Number(process.env.DB_PORT || 3306);
const DB_USERNAME = process.env.DB_USERNAME || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const DB_NAME = process.env.DB_NAME || "miappdb_servicio";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USERNAME,
  password: DB_PASSWORD,
  database: DB_NAME,
  synchronize: false,
  logging: false,
  entities: [Usuario, Cliente, EquipoCliente, OrdenServicio],
  migrations: [path.join(__dirname, "migrations/*.{ts,js}")],
});
