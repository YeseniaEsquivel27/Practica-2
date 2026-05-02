import { Router } from "express";
import { EquipoClienteController } from "../controllers/EquipoClienteController";
import { validateRequest } from "../middleware/validateRequest";
import { createUpdateEquipoClienteDto } from "../dtos/EquipoClienteDto";
import { IdParamDto } from "../dtos/IdParamDto";
import { checkJWT } from "../middleware/jwt";

const ROUTES = Router();

ROUTES.use(checkJWT);

ROUTES.get("/", EquipoClienteController.getEquipos);
ROUTES.get("/:id", validateRequest({ params: IdParamDto }), EquipoClienteController.getEquipoById);
ROUTES.post("/", validateRequest({ body: createUpdateEquipoClienteDto }), EquipoClienteController.createEquipo);
ROUTES.patch(
  "/:id",
  validateRequest({ params: IdParamDto, body: createUpdateEquipoClienteDto }),
  EquipoClienteController.updateEquipo,
);
ROUTES.delete("/:id", validateRequest({ params: IdParamDto }), EquipoClienteController.deleteEquipo);

export default ROUTES;
