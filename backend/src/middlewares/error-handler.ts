import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (isCelebrateError(err)) {
    const details = Array.from(err.details.values())[0] as any;
    const message = details?.message || 'Ошибка валидации данных';
    return res.status(400).json({ message });
  }

  const statusCode: number = err.statusCode || 500;
  const message: string =
    statusCode === 500
      ? 'На сервере произошла ошибка'
      : err.message || 'Произошла ошибка';

  return res.status(statusCode).json({ message });
};

export default errorHandler;

