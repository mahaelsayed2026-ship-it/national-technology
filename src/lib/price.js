export const formatPrice = (n) => Number(n).toLocaleString('en-US');

export const hasPrice = (product) => Number(product?.price) > 0;

export const hasDiscount = (product) =>
  hasPrice(product) && Number(product.oldPrice) > Number(product.price);