/**
 * Helper centralizado para tracking de conversiones.
 * Compatible con Google Analytics 4 (window.gtag) y Plausible (window.plausible).
 * Cuando no hay script de analytics cargado, registra en consola en modo desarrollo.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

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
    detail,
  });
}

export function trackProjectDemoClick(projectName, url) {
  trackEvent('project_demo_click', {
    project: projectName,
    url,
  });
}
