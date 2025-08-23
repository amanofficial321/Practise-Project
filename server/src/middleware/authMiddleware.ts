import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

const JWT_SECRET = process.env.JWT_SECRET!;

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.AuthToken;
  if (!token) return res.sendStatus(401);

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('decoded', decoded)
    // req.user = decoded;
    next();
  } catch (err) {
    res.sendStatus(403);
  }
};
