import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { EquipoCliente } from "../entities/EquipoCliente";

export class EquipoClienteController {
  static getEquipos = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(EquipoCliente);
      const equipos = await repo.find({ where: { activo: true } });
      return res.status(200).json(equipos);
    } catch {
      return res.status(500).json({ message: "Error al obtener los equipos" });
    }
  };

  static getEquipoById = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(EquipoCliente);
      const equipo = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!equipo) {
        return res.status(404).json({ message: "Equipo no encontrado" });
      }

      return res.status(200).json(equipo);
    } catch {
      return res.status(500).json({ message: "Error al obtener el equipo" });
    }
  };

  static createEquipo = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(EquipoCliente);
      const equipo = repo.create({ ...req.body, activo: true });
      await repo.save(equipo);
      return res.status(201).json(equipo);
    } catch {
      return res.status(500).json({ message: "Error al crear el equipo" });
    }
  };

  static updateEquipo = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(EquipoCliente);
      const equipo = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!equipo) {
        return res.status(404).json({ message: "Equipo no encontrado" });
      }

      repo.merge(equipo, req.body);
      await repo.save(equipo);
      return res.status(200).json(equipo);
    } catch {
      return res.status(500).json({ message: "Error al actualizar el equipo" });
    }
  };

  static deleteEquipo = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(EquipoCliente);
      const equipo = await repo.findOneBy({ id: Number(req.params.id), activo: true });

      if (!equipo) {
        return res.status(404).json({ message: "Equipo no encontrado" });
      }

      equipo.activo = false;
      await repo.save(equipo);
      return res.status(200).json({ message: "Equipo eliminado correctamente" });
    } catch {
      return res.status(500).json({ message: "Error al eliminar el equipo" });
    }
  };
}
