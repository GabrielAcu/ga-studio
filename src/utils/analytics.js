import { track } from '@vercel/analytics';

/**
 * Tracking centralizado de conversiones:
 * - Vercel Analytics (activo en producción)
 * - Compatible también con Google Analytics 4 (window.gtag) y Plausible
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  try {
    track(eventName, params);
  } catch {
    // No bloquear la navegación si el tracker falla o está bloqueado
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: params });
  }

  if (import.meta.env.DEV) {
    console.info(`[Analytics] ${eventName}`, params);
  }
}

export function trackWhatsAppClick(source, detail = '') {
  trackEvent('whatsapp_click', {
    source,
    detail: detail || 'direct',
  });
}

export function trackProjectDemoClick(projectName, url) {
  trackEvent('project_demo_click', {
    project: projectName,
    url,
  });
}
