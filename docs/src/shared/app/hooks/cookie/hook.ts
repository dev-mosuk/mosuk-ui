'use client';

import { UseCookieProps } from '@/shared/app/hooks/cookie/hook.interface';
import CookieContext from '@/shared/app/providers/cookie/context/context';
import { useContext } from 'react';

export default function useCookie(): UseCookieProps {
  // 0. Контекст
  const context = useContext(CookieContext);

  if (!context) {
    throw new Error('useCookie must be used within <CookieProvider>');
  }

  // 1. Возврат
  return context;
}
