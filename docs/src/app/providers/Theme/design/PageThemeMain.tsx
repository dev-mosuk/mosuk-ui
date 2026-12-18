'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { useTheme } from '@mosuk/ui/hooks/Theme';
import { Theme, ThemeProvider } from '@mosuk/ui/providers/Theme';

type PageThemeMainProps = {
  code: string;
};

export default function PageThemeMain(props: PageThemeMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>ThemeProvider</Typography>

      <Demo>
        <PageThemeMainPreview />
        <PageThemeMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageThemeMainPreviewDemo() {
  // 0. Данные
  const { theme, setTheme } = useTheme();
  const isDark = theme === Theme.Dark;

  // 1. Обработчики
  const handleToggle = () => {
    setTheme(isDark ? Theme.Light : Theme.Dark);
  };

  // 2. Рендер
  return (
    <div
      className={classNames(
        'flex flex-col items-center justify-center',
        'gap-3',
      )}
    >
      <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
        {`theme={${theme}}`}
      </Typography>

      <Button
        type='button'
        onClick={handleToggle}
        aria-label={isDark ? 'Светлая тема' : 'Тёмная тема'}
        className={classNames(
          'group/button',
          'button-8',
          'action-fill-primary-500',
          'duration-200',
          'hover:action-fill-primary-600',
        )}
      >
        {isDark ? (
          <Sun
            aria-hidden
            strokeWidth={2}
            className={classNames('size-4', 'text-white')}
          />
        ) : (
          <Moon
            aria-hidden
            strokeWidth={2}
            className={classNames('size-4', 'text-white')}
          />
        )}
        <span
          className={classNames(
            'text-white',
            'font-light',
            'duration-200',
            'group-hover/button:text-white',
          )}
        >
          {isDark ? 'Light' : 'Dark'}
        </span>
      </Button>
    </div>
  );
}

function PageThemeMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <ThemeProvider storageKey='@mosuk/ui-docs-theme-demo'>
        <PageThemeMainPreviewDemo />
      </ThemeProvider>
    </Demo.Preview>
  );
}

function PageThemeMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
