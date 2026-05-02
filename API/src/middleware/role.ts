import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Usuario } from "../entities/Usuario";

export const checkRole = (rolesPermitidos: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = (req as any).userId;
    if (!userId) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const repo = AppDataSource.getRepository(Usuario);
    const user = await repo.findOneBy({ id: userId });

    if (!user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    if (!rolesPermitidos.includes(user.role)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    next();
  };
};
