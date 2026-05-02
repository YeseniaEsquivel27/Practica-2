import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { OrdenServicio } from "../entities/OrdenServicio";

export class OrdenServicioController {
  static getOrdenes = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(OrdenServicio);
      const ordenes = await repo.find({ where: { activo: true } });
      return res.status(200).json(ordenes);
    } catch {
      return res.status(500).json({ message: "Error al obtener las órdenes" });
    }
  };

  static getOrdenById = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(OrdenServicio);
      const orden = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!orden) {
        return res.status(404).json({ message: "Orden no encontrada" });
      }

      return res.status(200).json(orden);
    } catch {
      return res.status(500).json({ message: "Error al obtener la orden" });
    }
  };

  static createOrden = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(OrdenServicio);
      const existe = await repo.findOneBy({ numeroOrden: req.body.numeroOrden });

      if (existe) {
        return res.status(400).json({ message: "El número de orden ya existe" });
      }

      const orden = repo.create({ ...req.body, activo: true });
      await repo.save(orden);
      return res.status(201).json(orden);
    } catch {
      return res.status(500).json({ message: "Error al crear la orden" });
    }
  };

  static updateOrden = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(OrdenServicio);
      const orden = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!orden) {
        return res.status(404).json({ message: "Orden no encontrada" });
      }

      const duplicada = await repo.findOneBy({ numeroOrden: req.body.numeroOrden });
      if (duplicada && duplicada.id !== orden.id) {
        return res.status(400).json({ message: "El número de orden ya existe" });
      }

      repo.merge(orden, req.body);
      await repo.save(orden);
      return res.status(200).json(orden);
    } catch {
      return res.status(500).json({ message: "Error al actualizar la orden" });
    }
  };

  static deleteOrden = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(OrdenServicio);
      const orden = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!orden) {
        return res.status(404).json({ message: "Orden no encontrada" });
      }

      orden.activo = false;
      await repo.save(orden);
      return res.status(200).json({ message: "Orden eliminada correctamente" });
    } catch {
      return res.status(500).json({ message: "Error al eliminar la orden" });
    }
  };
}
