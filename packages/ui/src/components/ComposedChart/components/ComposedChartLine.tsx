import type { ComponentProps } from 'react';
import { Line } from 'recharts';

export type ComposedChartLineProps = ComponentProps<typeof Line>;
export { Line as ComposedChartLine };