import type { Popover as BaseUIPopover } from '@base-ui/react/popover';
import { createContext } from 'react';

export type PopoverContextProps = {
  keepMounted?: boolean;
  container?: BaseUIPopover.Portal.Props['container'];
};

export const PopoverContext = createContext<PopoverContextProps | null>(null);