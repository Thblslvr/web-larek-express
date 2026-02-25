import { IOrder, IOrderResult } from '../../../utils/types';
import { createAsyncThunk } from '../../hooks';

export const createOrder = createAsyncThunk<IOrderResult, IOrder>(
<<<<<<< HEAD
  'products/createOrder', (orderData, {extra: {orderProducts}}) => {
=======
  'order/createOrder', (orderData, {extra: {orderProducts}}) => {
>>>>>>> d73b935 (Initialize admin)
    return orderProducts(orderData)
  }
);
