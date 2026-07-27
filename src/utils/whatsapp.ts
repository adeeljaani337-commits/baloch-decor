import { CartItem, Product } from '../types';

export const WHATSAPP_NUMBER = '03007418315';
export const WHATSAPP_INTL = '923007418315';

/**
 * Format price in PKR currency
 */
export const formatPKR = (amount: number): string => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0
  }).format(amount).replace('PKR', 'Rs.');
};

/**
 * Generate direct single product WhatsApp link according to requested format
 */
export const getSingleProductWhatsAppUrl = (
  product: Product,
  quantity: number = 1,
  phone: string = WHATSAPP_INTL
): string => {
  const formattedPrice = formatPKR(product.price);
  const message = `Hello Baloch Decor, I want to order:
Product Name: ${product.name}
Price: ${formattedPrice}
Quantity: ${quantity}
Please provide further details.`;

  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone.startsWith('92') ? cleanPhone : '92' + cleanPhone.replace(/^0/, '')}?text=${encodedMessage}`;
};

/**
 * Generate full shopping cart WhatsApp link
 */
export const getCartWhatsAppUrl = (
  items: CartItem[],
  totalAmount: number,
  phone: string = WHATSAPP_INTL
): string => {
  if (items.length === 0) return '';

  let message = `Hello Baloch Decor, I want to place a cart order:\n\n`;

  items.forEach((item, index) => {
    message += `${index + 1}. ${item.product.name}\n   Price: ${formatPKR(item.product.price)} x ${item.quantity} = ${formatPKR(item.product.price * item.quantity)}\n`;
  });

  message += `\nTotal Amount: ${formatPKR(totalAmount)}\n`;
  message += `Please confirm my order and provide payment & delivery details.`;

  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone.startsWith('92') ? cleanPhone : '92' + cleanPhone.replace(/^0/, '')}?text=${encodedMessage}`;
};

/**
 * Generate quick inquiry message for general questions
 */
export const getGeneralInquiryWhatsAppUrl = (
  customText?: string,
  phone: string = WHATSAPP_INTL
): string => {
  const message = customText || 'Hello Baloch Decor, I have a question about automobile customization services. Please assist me.';
  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone.startsWith('92') ? cleanPhone : '92' + cleanPhone.replace(/^0/, '')}?text=${encodedMessage}`;
};
