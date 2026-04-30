import { UsuarioController } from "../controllers/UsuarioController";
import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import { createUpateUsuarioDto } from "../dtos/UsuarioDto";

const ROUTES = Router();

// GET - Obtener todos los usuarios
ROUTES.get("/", UsuarioController.getUsuarios);

// GET - Obtener usuario por ID
ROUTES.get("/:id", UsuarioController.getUsuarioById);

// POST - Crear nuevo usuario
ROUTES.post(
  "/",
  validateRequest({ body: createUpateUsuarioDto }),
  UsuarioController.createUsuarios,
);

// PATCH - Actualizar usuario
ROUTES.patch(
  "/:id",
  validateRequest({ body: createUpateUsuarioDto }),
  UsuarioController.updateUsuario,
);

// DELETE - Eliminar usuario
ROUTES.delete("/:id", UsuarioController.deleteUsuario);

export default ROUTES;
