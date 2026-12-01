import { Request, Response, NextFunction } from "express";

// 1. Middleware para registrar cada petición en consola (Logger)
export const requestLogger = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
};

// 2. Middleware para rutas no encontradas (404)
export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

// 3. Middleware global de manejo de errores (500)
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  console.error("Unhandled Error:", err.stack || err.message);
  res.status(500).json({
    message: "Internal server error",
    error: err.message,
  });
};
