import type { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import { createContext } from 'react';

export type ContextMenuContextProps = {
  keepMounted?: boolean;
  container?: BaseUIContextMenu.Portal.Props['container'];
};

export const ContextMenuContext = createContext<ContextMenuContextProps | null>(
  null,
);