import { Router } from "express";
import auth from "./auth";
import usuarios from "./usuario";
import clientes from "./cliente";
import equiposCliente from "./equipoCliente";
import ordenesServicio from "./ordenServicio";

const ROUTES = Router();

ROUTES.use("/auth", auth);
ROUTES.use("/clientes", clientes);
ROUTES.use("/equipos", equiposCliente);
ROUTES.use("/ordenes", ordenesServicio);
ROUTES.use("/usuarios", usuarios);

export default ROUTES;
