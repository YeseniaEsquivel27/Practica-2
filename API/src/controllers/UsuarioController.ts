import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Usuario } from "../entities/Usuario";

export class UsuarioController {
  static getUsuarios = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Usuario);
      const usuarios = await repo.find({ where: { activo: true } });
      return res.status(200).json(usuarios);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener los usuarios" });
    }
  };

  static getUsuarioById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id: parseInt(id as string), activo: true });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      return res.status(200).json(usuario);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener el usuario" });
    }
  };

  static createUsuarios = async (req: Request, res: Response) => {
    try {
      const { username, password, role } = req.body;

      const repo = AppDataSource.getRepository(Usuario);
      const existingUser = await repo.findOneBy({ username, activo: true });

      if (existingUser) {
        return res.status(400).json({
          message: "El nombre de usuario (correo electrónico) ya existe",
        });
      }

      const newUser = repo.create({ username, password, role });
      newUser.hashPassword();

      await repo.save(newUser);

      return res.status(201).json({ message: "Usuario creado exitosamente", data: newUser });
    } catch (error) {
      return res.status(500).json({ message: "Error al crear el usuario" });
    }
  };

  static updateUsuario = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { username, password, role } = req.body;

      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id: parseInt(id as string), activo: true });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      if (username && username !== usuario.username) {
        const existingUser = await repo.findOneBy({ username, activo: true });
        if (existingUser) {
          return res.status(400).json({
            message: "El nombre de usuario (correo electrónico) ya existe",
          });
        }
      }

      if (username) usuario.username = username;
      if (password) {
        usuario.password = password;
        usuario.hashPassword();
      }
      if (role) usuario.role = role;

      await repo.save(usuario);

      return res.status(200).json({ message: "Usuario actualizado exitosamente", data: usuario });
    } catch (error) {
      return res.status(500).json({ message: "Error al actualizar el usuario" });
    }
  };

  static deleteUsuario = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id: parseInt(id as string), activo: true });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      usuario.activo = false;
      await repo.save(usuario);

      return res.status(200).json({ message: "Usuario eliminado exitosamente" });
    } catch (error) {
      return res.status(500).json({ message: "Error al eliminar el usuario" });
    }
  };
}
