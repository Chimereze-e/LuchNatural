const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });

export const formatPrice = (amount) => naira.format(amount);
