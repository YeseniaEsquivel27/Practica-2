import { Request, Response, NextFunction } from 'express';
import config from '../config/config';
import * as jwt from 'jsonwebtoken';

export const checkJWT = (req: Request, res: Response, next: NextFunction) => {
  const tokenHeader = req.headers['token'];
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ')
    ? authHeader.slice('Bearer '.length).trim()
    : undefined;
  const token =
    (Array.isArray(tokenHeader) ? tokenHeader[0] : tokenHeader) ?? bearerToken;

  if (!token) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as { userId: number };
    (req as any).userId = decoded.userId;
    const refreshToken = jwt.sign({ userId: decoded.userId }, config.jwtSecret, {
      expiresIn: '3m',
    });
    res.setHeader('token', refreshToken);
    res.setHeader('Authorization', `Bearer ${refreshToken}`);
  } catch (error) {
    return res.status(401).json({ message: ' Not authorized' });
  }
  next();
};
