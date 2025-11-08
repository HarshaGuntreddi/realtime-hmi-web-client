import React, { CSSProperties } from 'react';

interface VirtualizedTableProps<T> {
  rows: T[];
  rowHeight?: number;
  height?: number;
  renderRow: (row: T, index: number) => React.ReactNode;
}

export function VirtualizedTable<T>({
  rows,
  rowHeight = 28,
  height = 320,
  renderRow
}: VirtualizedTableProps<T>) {
  const [scrollTop, setScrollTop] = React.useState(0);
  const total = rows.length;
  const visibleCount = Math.ceil(height / rowHeight);
  const start = Math.floor(scrollTop / rowHeight);
  const end = Math.min(total, start + visibleCount + 4);
  const offsetY = start * rowHeight;

  const onScroll: React.UIEventHandler<HTMLDivElement> = e => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const containerStyle: CSSProperties = {
    height,
    overflow: 'auto',
    border: '1px solid #222',
    fontSize: 12
  };

  const innerStyle: CSSProperties = {
    height: total * rowHeight,
    position: 'relative'
  };

  const rowStyle: CSSProperties = {
    position: 'absolute',
    left: 0,
    right: 0,
    height: rowHeight,
    display: 'flex',
    alignItems: 'center',
    padding: '0 6px',
    boxSizing: 'border-box',
    borderBottom: '1px solid #333'
  };

  const visible = [];
  for (let i = start; i < end; i++) {
    const y = offsetY + (i - start) * rowHeight;
    visible.push(
      <div key={i} style={{ ...rowStyle, top: y }}>
        {renderRow(rows[i], i)}
      </div>
    );
  }

  return (
    <div style={containerStyle} onScroll={onScroll}>
      <div style={innerStyle}>
        {visible}
      </div>
    </div>
  );
}
