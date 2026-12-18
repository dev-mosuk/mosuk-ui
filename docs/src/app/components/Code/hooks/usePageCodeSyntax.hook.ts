'use client';

import useDocsTheme from '@/shared/app/hooks/theme/hook';
import { useEffect, useState } from 'react';
import {
  oneDark,
  oneLight,
} from 'react-syntax-highlighter/dist/esm/styles/prism';

function createSyntaxStyle(base: typeof oneLight) {
  return {
    ...base,
    'code[class*="language-"]': {
      ...base['code[class*="language-"]'],
      background: 'transparent',
    },
    'pre[class*="language-"]': {
      ...base['pre[class*="language-"]'],
      background: 'transparent',
    },
  };
}

const lightSyntaxStyle = createSyntaxStyle(oneLight);
const darkSyntaxStyle = createSyntaxStyle(oneDark);

export default function usePageCodeSyntax() {
  // 0. Данные
  const { theme } = useDocsTheme();

  // 1. Состояние - до mount держим light, иначе SSR и клиент расходятся по localStorage
  const [isMounted, setIsMounted] = useState(false);

  // 2. Эффекты
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 3. Возврат
  if (!isMounted) {
    return lightSyntaxStyle;
  }

  return theme === 'dark' ? darkSyntaxStyle : lightSyntaxStyle;
}
