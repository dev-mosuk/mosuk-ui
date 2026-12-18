import type { Popover } from '@/components/Popover';
import type { ReactNode } from 'react';

export type SelectOverviewPopupProps = Popover.Overview.Popup.Props & {
  empty?: ReactNode;
};
