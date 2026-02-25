import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

export const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      payment, email, phone, address, total, items,
    } = req.body;

    const products = await Product.find({ _id: { $in: items } });

    if (products.length !== items.length) {
      return next(
        new BadRequestError('Некоторые товары не найдены'),
      );
    }

    const hasNullPrice = products.some((p) => p.price === null);

    if (hasNullPrice) {
      return next(
        new BadRequestError('Нельзя заказать товар с неуказанной ценой'),
      );
    }

    const calculatedTotal = products.reduce(
      (sum, p) => sum + (p.price || 0),
      0,
    );

    if (calculatedTotal !== total) {
      return next(
        new BadRequestError('Общая сумма не соответствует сумме товаров'),
      );
    }

    const orderId = faker.string.uuid();

    return res.status(201).json({
      id: orderId,
      total: calculatedTotal,
    });
  } catch (error) {
    return next(error);
  }
};