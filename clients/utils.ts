
import { CartItem } from './types';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 }).format(amount);
};

export const getItemPayablePrice = (item: CartItem) => {
    return item.plan === 'installment' && item.installment ? item.installment.deposit : item.price;
};
