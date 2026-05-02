import { Router } from "express";
import { OrdenServicioController } from "../controllers/OrdenServicioController";
import { validateRequest } from "../middleware/validateRequest";
import { createUpdateOrdenServicioDto } from "../dtos/OrdenServicioDto";
import { IdParamDto } from "../dtos/IdParamDto";
import { checkJWT } from "../middleware/jwt";

const ROUTES = Router();

ROUTES.use(checkJWT);

ROUTES.get("/", OrdenServicioController.getOrdenes);
ROUTES.get("/:id", validateRequest({ params: IdParamDto }), OrdenServicioController.getOrdenById);
ROUTES.post("/", validateRequest({ body: createUpdateOrdenServicioDto }), OrdenServicioController.createOrden);
ROUTES.patch(
  "/:id",
  validateRequest({ params: IdParamDto, body: createUpdateOrdenServicioDto }),
  OrdenServicioController.updateOrden,
);
ROUTES.delete("/:id", validateRequest({ params: IdParamDto }), OrdenServicioController.deleteOrden);

export default ROUTES;
