import { BUSINESS_CONFIG } from '../config/businessConfig';

/**
 * Builds a properly encoded WhatsApp click-to-chat URL using the single
 * centralized business WhatsApp URL constant.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encoded}`;
}

/**
 * Dispatches a structured analytics event whenever any WhatsApp CTA is clicked.
 */
export function trackWhatsAppClick(source: string, message?: string): void {
  try {
    const detail = {
      event: 'whatsapp_cta_click',
      brand: BUSINESS_CONFIG.brandName,
      source,
      messagePreview: message ? message.slice(0, 120) : '',
      timestamp: new Date().toISOString(),
    };
    window.dispatchEvent(new CustomEvent('naqsh:whatsapp_click', { detail }));
    const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(detail);
    }
  } catch {
    // Analytics must never block navigation
  }
}

/**
 * Generates and downloads a standards-compliant .ics calendar invite
 * for the user's selected event date from the interactive planner.
 */
export function downloadEventIcs(params: {
  eventType: string;
  eventDate: string; // YYYY-MM-DD
  guestCount: string;
  designMood: string;
  clientName?: string;
}): void {
  const { eventType, eventDate, guestCount, designMood, clientName } = params;
  const cleanDate = eventDate.replace(/-/g, '');
  const nextDayDate = (() => {
    const d = new Date(`${eventDate}T00:00:00`);
    d.setDate(d.getDate() + 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}${m}${day}`;
  })();

  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const summary = `${eventType} — ${BUSINESS_CONFIG.brandName}`;
  const description = [
    `Celebration: ${eventType}`,
    `Design Aesthetic: ${designMood}`,
    `Estimated Guests: ${guestCount}`,
    clientName ? `Host: ${clientName}` : '',
    `Connect with ${BUSINESS_CONFIG.brandName}: ${BUSINESS_CONFIG.displayPhoneNumber} (${BUSINESS_CONFIG.whatsappUrl})`,
  ]
    .filter(Boolean)
    .join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Naqsh Events by Ahmad//Event Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:naqsh-${cleanDate}-${Date.now()}@naqshevents`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextDayDate}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `naqsh-events-${eventType.toLowerCase().replace(/\s+/g, '-')}-${cleanDate}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
