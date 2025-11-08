// very small offline cache helper
// real impl would use indexeddb; here localStorage to keep it simple

const TAG_KEY = 'offline_tags';
const ALARM_KEY = 'offline_alarms';

export function saveOffline<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function loadOffline<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export const offlineTagKey = TAG_KEY;
export const offlineAlarmKey = ALARM_KEY;
