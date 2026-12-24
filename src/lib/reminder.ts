// Service worker registration and the daily study reminder (see components/Reminder.astro).
import { withBase } from './format';
import { DEFAULT_LOCALE, clientT, localeOf, localePath, type Key } from '../i18n';

const TAG = 'study-reminder';
const REMINDER_CACHE = 'easy-review-reminder'; // read by public/sw.js
const base = () => withBase('');
const clientLocale = () => localeOf(document.documentElement.dataset.locale);

type PeriodicSyncRegistration = ServiceWorkerRegistration & {
  periodicSync?: { register(tag: string, o: { minInterval: number }): Promise<void>; unregister(tag: string): Promise<void>; getTags(): Promise<string[]> };
};

export function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register(`${base()}sw.js`, { scope: base() }).then(saveForOffline).catch(() => undefined);
  // Browsers may clear a site's data to free space; an installed app asks to keep it.
  if (matchMedia('(display-mode: standalone)').matches) navigator.storage?.persist?.().catch(() => undefined);
}

// Hands the worker this page, the files it loaded and the offline pages, which it saves when missing.
async function saveForOffline() {
  const { active } = await navigator.serviceWorker.ready;
  const used = performance.getEntriesByType('resource').map((r) => r.name);
  const offline = [...new Set([DEFAULT_LOCALE, clientLocale()])].map((l) => new URL(`${localePath(l, '/offline')}/`, location.origin).href);
  active?.postMessage({ type: 'save', urls: [location.origin + location.pathname, ...used, ...offline] });
}

async function registration(): Promise<PeriodicSyncRegistration | undefined> {
  if (!('serviceWorker' in navigator)) return undefined;
  return (await navigator.serviceWorker.getRegistration(base())) as PeriodicSyncRegistration | undefined;
}

// Browsers that expose Periodic Background Sync but can't use it here (not installed, headless) reject getTags().
async function isOn() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return false;
  try {
    const reg = await registration();
    return !!(await reg?.periodicSync?.getTags())?.includes(TAG);
  } catch {
    return false;
  }
}

// Chromium grants this only to an installed app that the reader uses.
async function canSchedule() {
  try {
    return (await navigator.permissions.query({ name: 'periodic-background-sync' as PermissionName })).state === 'granted';
  } catch {
    return false;
  }
}

// The worker has no page to read the language from, so the notification text is saved for it.
async function saveReminderText() {
  const t = clientT();
  const url = new URL(localePath(clientLocale(), '/'), location.origin).href;
  const text = { title: t('remind.ics.alarm'), body: t('remind.body'), url };
  await (await caches.open(REMINDER_CACHE)).put(`${base()}reminder-text`, Response.json(text));
}

// Returns the interface string to show.
async function toggleNotifications(): Promise<Key> {
  const reg = await registration();
  if (!reg?.periodicSync || !('Notification' in window)) return 'remind.unsupported';
  if (await isOn()) {
    await reg.periodicSync.unregister(TAG);
    return 'remind.off';
  }
  if (!(await canSchedule())) return 'remind.install';
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return permission === 'denied' ? 'remind.blocked' : 'remind.dismissed';
  try {
    await saveReminderText();
    await reg.periodicSync.register(TAG, { minInterval: 24 * 60 * 60 * 1000 });
    return 'remind.on';
  } catch {
    return 'remind.install';
  }
}

// A repeating daily calendar event at the chosen local time, linking back to the site.
function dailyEvent(time: string) {
  const [h, m] = time.split(':').map(Number);
  const start = new Date();
  start.setHours(h, m, 0, 0);
  if (start < new Date()) start.setDate(start.getDate() + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  const local = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const end = new Date(start.getTime() + 15 * 60 * 1000);
  const url = new URL(localePath(clientLocale(), '/'), location.origin).href;
  return { start: local(start), end: local(end), url };
}

// Google Calendar imports .ics files only on a computer, so phones get a prefilled event instead.
function openGoogleCalendar(time: string) {
  const t = clientT();
  const { start, end, url } = dailyEvent(time);
  const query = new URLSearchParams({
    action: 'TEMPLATE', text: t('remind.ics.summary'), details: t('remind.ics.description', { url }),
    dates: `${start}/${end}`, recur: 'RRULE:FREQ=DAILY',
  });
  window.open(`https://calendar.google.com/calendar/render?${query}`, '_blank', 'noopener');
}

function downloadCalendar(time: string) {
  const t = clientT();
  const { start, end, url } = dailyEvent(time);
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Easy Review//Study reminder//EN',
    'BEGIN:VEVENT', `UID:study-reminder@${location.host}`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${start}`, `DTEND:${end}`, 'RRULE:FREQ=DAILY',
    `SUMMARY:${t('remind.ics.summary')}`, `DESCRIPTION:${t('remind.ics.description', { url })}`, `URL:${url}`,
    'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', `DESCRIPTION:${t('remind.ics.alarm')}`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'easy-review-reminder.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export async function setupReminder() {
  registerServiceWorker();
  const t = clientT();
  const root = document.querySelector<HTMLDetailsElement>('[data-remind]');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  const notify = root.querySelector<HTMLButtonElement>('[data-remind-notify]')!;
  const label = root.querySelector<HTMLElement>('[data-remind-notify-label]')!;
  const status = root.querySelector<HTMLElement>('[data-remind-status]')!;
  const refresh = async () => {
    const on = await isOn();
    notify.classList.toggle('is-on', on);
    label.textContent = on ? t('remind.onTurnOff') : t('remind.turnOn');
    if (on) await saveReminderText();
  };
  notify.addEventListener('click', async () => { status.textContent = t(await toggleNotifications()); refresh(); });
  const time = () => root.querySelector<HTMLInputElement>('[data-remind-time]')!.value || '19:00';
  root.querySelector('[data-remind-ics]')!.addEventListener('click', () => downloadCalendar(time()));
  root.querySelector('[data-remind-google]')!.addEventListener('click', () => openGoogleCalendar(time()));
  const close = (ev: MouseEvent) => {
    if (!root.isConnected) return document.removeEventListener('click', close);
    if (root.open && !root.contains(ev.target as Node)) root.open = false;
  };
  document.addEventListener('click', close);
  refresh();
}
