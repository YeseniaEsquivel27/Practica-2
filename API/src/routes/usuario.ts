import { UsuarioController } from "../controllers/UsuarioController";
import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import { createUpateUsuarioDto } from "../dtos/UsuarioDto";
import { checkJWT } from "../middleware/jwt";

const ROUTES = Router();

ROUTES.use(checkJWT);

ROUTES.get("/", UsuarioController.getUsuarios);
ROUTES.get("/:id", UsuarioController.getUsuarioById);
ROUTES.post(
  "/",
  validateRequest({ body: createUpateUsuarioDto }),
  UsuarioController.createUsuarios,
);
ROUTES.patch(
  "/:id",
  validateRequest({ body: createUpateUsuarioDto }),
  UsuarioController.updateUsuario,
);
ROUTES.delete("/:id", UsuarioController.deleteUsuario);

export default ROUTES;
