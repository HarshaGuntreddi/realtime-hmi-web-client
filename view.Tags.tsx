import React from 'react';
import type { TagValue } from './types';
import { VirtualizedTable } from './virtualizedTable';

interface Props {
  tags: TagValue[];
}

export const TagsView: React.FC<Props> = ({ tags }) => {
  return (
    <section>
      <h2>tags</h2>
      <VirtualizedTable
        rows={tags}
        renderRow={(t) => (
          <>
            <div style={{ flex: 2 }}>{t.name}</div>
            <div style={{ flex: 1 }}>{String(t.value)}</div>
            <div style={{ flex: 1 }}>{t.quality}</div>
            <div style={{ flex: 1 }}>{t.ts}</div>
          </>
        )}
      />
    </section>
  );
};
