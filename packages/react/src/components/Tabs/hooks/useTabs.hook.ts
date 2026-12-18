import type { TabsContextProps } from '@/components/Tabs/contexts/Tabs.context';
import { TabsContext } from '@/components/Tabs/contexts/Tabs.context';
import { useContext } from 'react';

export type UseTabsProps = TabsContextProps;

export function useTabs(): UseTabsProps {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error('useTabs must be used within Tabs');
  }

  return context;
}
