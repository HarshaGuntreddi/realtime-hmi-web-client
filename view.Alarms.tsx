import React from 'react';
import type { Alarm } from './types';
import { VirtualizedTable } from './virtualizedTable';

interface Props {
  alarms: Alarm[];
}

function color(sev: Alarm['severity']) {
  switch (sev) {
    case 'CRITICAL': return '#ff4d4f';
    case 'HIGH': return '#ff7a45';
    case 'MEDIUM': return '#faad14';
    default: return '#8c8c8c';
  }
}

export const AlarmsView: React.FC<Props> = ({ alarms }) => {
  return (
    <section>
      <h2>alarms</h2>
      <VirtualizedTable
        rows={alarms}
        renderRow={(a) => (
          <>
            <div style={{ flex: 2, color: color(a.severity) }}>{a.tag}</div>
            <div style={{ flex: 1 }}>{a.severity}</div>
            <div style={{ flex: 3 }}>{a.message}</div>
            <div style={{ flex: 1 }}>{a.active ? 'active' : 'cleared'}</div>
            <div style={{ flex: 1 }}>{a.ts}</div>
          </>
        )}
      />
    </section>
  );
};
