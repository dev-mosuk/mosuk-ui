import type { Button } from '@/components/Button';
import type { HTMLAttributes } from 'react';

export type BreadcrumbsProps = {
  size?: Button.Props['size'];
  variant?: Button.Props['variant'];
} & HTMLAttributes<HTMLElement>;
