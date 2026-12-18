import type { DrawerDirection } from '@/components/Drawer/enums/Drawer.enums';
import { createContext } from 'react';
import type { Drawer as BaseUiDrawer } from '@base-ui/react';

export interface DrawerContextProps {
  direction: DrawerDirection | `${DrawerDirection}`;
  keepMounted?: boolean;
  container?: BaseUiDrawer.Portal.Props['container'];
}

export const DrawerContext = createContext<DrawerContextProps | null>(null);
