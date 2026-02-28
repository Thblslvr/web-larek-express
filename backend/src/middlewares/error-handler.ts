import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';

interface CelebrateDetails {
  message?: string;
}

const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isCelebrateError(err)) {
    const details = Array.from(err.details.values())[0] as CelebrateDetails | undefined;
    const message = details?.message || 'Ошибка валидации данных';
    return res.status(400).json({ message });
  }

  const statusCode: number = (err as { statusCode?: number }).statusCode || 500;
  const message: string = statusCode === 500
    ? 'На сервере произошла ошибка'
    : (err as Error).message || 'Произошла ошибка';

  return res.status(statusCode).json({ message });
};

export default errorHandler;
