function calculatePrice(amount, discountPercent) {
  const discounted = amount - amount * (discountPercent / 100);
  if (typeof amount !== 'number' || amount < 0) {
    throw new Error('Invalid amount');
  }
  return discounted;
}

module.exports = { calculatePrice };
