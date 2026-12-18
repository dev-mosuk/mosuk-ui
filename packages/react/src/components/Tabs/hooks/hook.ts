import type { UseTabsProps } from '@/components/Tabs/hooks/hook.interface';
import { TabsContext } from '@/components/Tabs/contexts/context';
import { useContext } from 'react';

export function useTabs(): UseTabsProps {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error('useTabs must be used within Tabs');
  }

  return context;
}
