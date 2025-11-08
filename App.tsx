import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import type { TagValue, Alarm, TrendPoint } from './types';
import { RbacProvider, IfRole, useRbac } from './rbac';
import { realtimeClient } from './wsClient';
import { loadOffline, offlineTagKey, offlineAlarmKey } from './offlineCache';
import { TagsView } from './view.Tags';
import { AlarmsView } from './view.Alarms';
import { TrendView } from './view.Trend';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useRbac();
  return (
    <div style={{ fontFamily: 'system-ui', fontSize: 13, color: '#f5f5f5', background: '#020308', minHeight: '100vh' }}>
      <header style={{ display: 'flex', alignItems: 'center', padding: '8px 16px', borderBottom: '1px solid #111' }}>
        <div style={{ fontWeight: 600 }}>hmi-rt-client</div>
        <nav style={{ marginLeft: 24, display: 'flex', gap: 12 }}>
          <Link to="/" style={{ color: '#9ca3af' }}>tags</Link>
          <Link to="/alarms" style={{ color: '#9ca3af' }}>alarms</Link>
          <Link to="/trend" style={{ color: '#9ca3af' }}>trend</Link>
        </nav>
        <div style={{ marginLeft: 'auto', opacity: 0.8 }}>
          {user ? user.name : 'anon'}
        </div>
      </header>
      <main style={{ padding: 16 }}>
        {children}
      </main>
    </div>
  );
};

const AppInner: React.FC = () => {
  const [tags, setTags] = useState<TagValue[]>(() => loadOffline<TagValue[]>(offlineTagKey) || []);
  const [alarms, setAlarms] = useState<Alarm[]>(() => loadOffline<Alarm[]>(offlineAlarmKey) || []);
  const [trend, setTrend] = useState<TrendPoint[]>([]);

  useEffect(() => {
    // connect to fake ws (point to real backend in prod)
    realtimeClient.connect('ws://localhost:7071/ws');

    const offTag = realtimeClient.onTag(t => {
      setTags(prev => {
        const next = [t, ...prev.filter(x => x.name !== t.name)].slice(0, 5000);
        realtimeClient.cacheSnapshot(next, alarms);
        return next;
      });
      setTrend(prev => [...prev.slice(-199), { ts: Date.now(), value: typeof t.value === 'number' ? t.value : Number.NaN }]);
    });

    const offAlarm = realtimeClient.onAlarm(a => {
      setAlarms(prev => {
        const next = [a, ...prev].slice(0, 5000);
        realtimeClient.cacheSnapshot(tags, next);
        return next;
      });
    });

    return () => {
      offTag();
      offAlarm();
    };
  }, []);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<TagsView tags={tags} />} />
          <Route path="/alarms" element={<AlarmsView alarms={alarms} />} />
          <Route path="/trend" element={
            <IfRole role="viewer">
              <TrendView points={trend} />
            </IfRole>
          } />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export const App: React.FC = () => (
  <RbacProvider>
    <AppInner />
  </RbacProvider>
);
