import { Router } from "express";
import { ClienteController } from "../controllers/ClienteController";
import { validateRequest } from "../middleware/validateRequest";
import { createUpdateClienteDto } from "../dtos/ClienteDto";
import { IdParamDto } from "../dtos/IdParamDto";
import { checkJWT } from "../middleware/jwt";

const ROUTES = Router();

ROUTES.use(checkJWT);

ROUTES.get("/", ClienteController.getClientes);
ROUTES.get("/:id", validateRequest({ params: IdParamDto }), ClienteController.getClienteById);
ROUTES.post("/", validateRequest({ body: createUpdateClienteDto }), ClienteController.createCliente);
ROUTES.patch(
  "/:id",
  validateRequest({ params: IdParamDto, body: createUpdateClienteDto }),
  ClienteController.updateCliente,
);
ROUTES.delete("/:id", validateRequest({ params: IdParamDto }), ClienteController.deleteCliente);

export default ROUTES;
