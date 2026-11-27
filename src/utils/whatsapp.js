import { siteConfig } from '../config/site';

/**
 * Genera una URL de WhatsApp con mensaje prellenado codificado.
 * @param {string} message - Mensaje contextual para el chat.
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
