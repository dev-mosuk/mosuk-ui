import type { ComponentProps } from 'react';
import { Cell } from 'recharts';

export type PieChartCellProps = ComponentProps<typeof Cell>;
export { Cell as PieChartCell };