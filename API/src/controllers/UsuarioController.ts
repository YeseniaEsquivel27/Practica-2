import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { AppDataSource } from "../data-source";
import { Usuario } from "../entities/Usuario";

export class UsuarioController {
  // Obtener todos los usuarios
  static getUsuarios = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Usuario);
      const usuarios = await repo.find();
      return res.status(200).json(usuarios);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener los usuarios" });
    }
  };

  // Obtener usuario por ID
  static getUsuarioById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id: parseInt(id as string) });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      return res.status(200).json(usuario);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener el usuario" });
    }
  };

  // Crear usuario
  static createUsuarios = async (req: Request, res: Response) => {
    try {
      const { username, password, role } = req.body;

      const repo = AppDataSource.getRepository(Usuario);

      // Verificar si el username ya existe
      const existingUser = await repo.findOneBy({ username });

      if (existingUser) {
        return res.status(400).json({
          message: "El nombre de usuario (correo electrónico) ya existe",
        });
      }

      // Crear el nuevo usuario
      const newUser = repo.create({ username, password, role });

      // Hashear la contraseña
      newUser.hashPassword();

      await repo.save(newUser);

      return res.status(201).json({ message: "Usuario creado exitosamente", data: newUser });
    } catch (error) {
      return res.status(500).json({ message: "Error al crear el usuario" });
    }
  };

  // Actualizar usuario
  static updateUsuario = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { username, password, role } = req.body;

      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id: parseInt(id as string) });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      // Verificar si el username ya existe en otro usuario
      if (username && username !== usuario.username) {
        const existingUser = await repo.findOneBy({ username });
        if (existingUser) {
          return res.status(400).json({
            message: "El nombre de usuario (correo electrónico) ya existe",
          });
        }
      }

      // Actualizar campos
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

  // Eliminar usuario
  static deleteUsuario = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id: parseInt(id as string) });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      await repo.remove(usuario);

      return res.status(200).json({ message: "Usuario eliminado exitosamente" });
    } catch (error) {
      return res.status(500).json({ message: "Error al eliminar el usuario" });
    }
  };
}

