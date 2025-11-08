import React from 'react';
import type { TrendPoint } from './types';
import { TrendChart } from './TrendChart';

interface Props {
  points: TrendPoint[];
}

export const TrendView: React.FC<Props> = ({ points }) => {
  return (
    <section>
      <h2>trend</h2>
      <TrendChart points={points} />
    </section>
  );
};
