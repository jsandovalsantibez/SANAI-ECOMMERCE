const currencyFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

export const formatCLP = (value: number) => currencyFormatter.format(value);

export const calculateDiscountPercentage = (price: number, originalPrice?: number) => {
  if (!originalPrice || originalPrice <= price) {
    return 0;
  }

  const discount = ((originalPrice - price) / originalPrice) * 100;
  return Math.round(discount);
};
