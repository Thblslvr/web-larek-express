import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { errors as celebrateErrors } from 'celebrate';

import productRoutes from './routes/products';
import orderRoutes from './routes/order';
import { requestLogger, errorLogger } from './middlewares/logger';
import errorHandler from './middlewares/error-handler';
import { DB_ADDRESS, PORT } from './config';
import NotFoundError from './errors/not-found-error';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(requestLogger);

mongoose
  .connect(DB_ADDRESS)
  .then(() => console.log('Подключено к MongoDB'))
  .catch((err) => console.error('Ошибка подключения к MongoDB:', err));

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/', productRoutes);
app.use('/', orderRoutes);

app.use('*', (_req, _res, next) => {
  next(new NotFoundError('Маршрут не найден'));
});

app.use(errorLogger);
app.use(celebrateErrors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
