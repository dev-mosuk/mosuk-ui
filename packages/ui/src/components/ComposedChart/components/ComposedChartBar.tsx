import type { ComponentProps } from 'react';
import { Bar } from 'recharts';

export type ComposedChartBarProps = ComponentProps<typeof Bar>;
export { Bar as ComposedChartBar };