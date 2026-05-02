import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Cliente } from "../entities/Cliente";

export class ClienteController {
  static getClientes = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Cliente);
      const clientes = await repo.find({ where: { activo: true } });
      return res.status(200).json(clientes);
    } catch {
      return res.status(500).json({ message: "Error al obtener los clientes" });
    }
  };

  static getClienteById = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Cliente);
      const cliente = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!cliente) {
        return res.status(404).json({ message: "Cliente no encontrado" });
      }

      return res.status(200).json(cliente);
    } catch {
      return res.status(500).json({ message: "Error al obtener el cliente" });
    }
  };

  static createCliente = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Cliente);
      const existe = await repo.findOneBy({ identificacion: req.body.identificacion });

      if (existe) {
        return res.status(400).json({ message: "La identificación ya existe" });
      }

      const cliente = repo.create({ ...req.body, activo: true });
      await repo.save(cliente);
      return res.status(201).json(cliente);
    } catch {
      return res.status(500).json({ message: "Error al crear el cliente" });
    }
  };

  static updateCliente = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Cliente);
      const cliente = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!cliente) {
        return res.status(404).json({ message: "Cliente no encontrado" });
      }

      const duplicado = await repo.findOneBy({ identificacion: req.body.identificacion });
      if (duplicado && duplicado.id !== cliente.id) {
        return res.status(400).json({ message: "La identificación ya existe" });
      }

      repo.merge(cliente, req.body);
      await repo.save(cliente);
      return res.status(200).json(cliente);
    } catch {
      return res.status(500).json({ message: "Error al actualizar el cliente" });
    }
  };

  static deleteCliente = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Cliente);
      const cliente = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!cliente) {
        return res.status(404).json({ message: "Cliente no encontrado" });
      }

      cliente.activo = false;
      await repo.save(cliente);
      return res.status(200).json({ message: "Cliente eliminado correctamente" });
    } catch {
      return res.status(500).json({ message: "Error al eliminar el cliente" });
    }
  };
}
