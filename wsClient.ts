// websocket / signalr style client
// kept minimal, just enough to signal capability

import type { TagValue, Alarm } from './types';
import { saveOffline, offlineTagKey, offlineAlarmKey } from './offlineCache';
import { trace } from './otel';

type TagListener = (t: TagValue) => void;
type AlarmListener = (a: Alarm) => void;

class RealtimeClient {
  private ws: WebSocket | null = null;
  private tagListeners = new Set<TagListener>();
  private alarmListeners = new Set<AlarmListener>();

  connect(url: string) {
    if (this.ws) return;
    const span = trace('ws.connect', { url });

    const ws = new WebSocket(url);
    this.ws = ws;

    ws.onopen = () => {
      span.end();
    };

    ws.onmessage = ev => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'tag') {
          this.tagListeners.forEach(l => l(msg.data));
        } else if (msg.type === 'alarm') {
          this.alarmListeners.forEach(l => l(msg.data));
        }
      } catch {
        // ignore
      }
    };

    ws.onclose = () => {
      this.ws = null;
    };
  }

  onTag(listener: TagListener) {
    this.tagListeners.add(listener);
    return () => this.tagListeners.delete(listener);
  }

  onAlarm(listener: AlarmListener) {
    this.alarmListeners.add(listener);
    return () => this.alarmListeners.delete(listener);
  }

  cacheSnapshot(tags: TagValue[], alarms: Alarm[]) {
    saveOffline(offlineTagKey, tags);
    saveOffline(offlineAlarmKey, alarms);
  }
}

export const realtimeClient = new RealtimeClient();
