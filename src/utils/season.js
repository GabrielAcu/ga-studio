/**
 * Determina si la campaña navideña está activa automáticamente por calendario:
 * - Activa del 1 de noviembre al 10 de enero.
 * - Override por URL para pruebas o demos: ?navidad=on o ?navidad=off
 */
export function isChristmasSeason() {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('navidad');
    if (param === 'on') return true;
    if (param === 'off') return false;
  }

  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  return month === 11 || month === 12 || (month === 1 && day <= 10);
}
