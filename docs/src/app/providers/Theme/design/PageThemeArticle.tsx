'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageThemeArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ThemeProvider'>
      <Typography variant='tertiary' type='p3'>
        ThemeProvider хранит тему приложения, пишет её в localStorage и
        выставляет <span className={classNames('font-medium')}>data-theme</span>{' '}
        и <span className={classNames('font-medium')}>colorScheme</span> на{' '}
        <span className={classNames('font-medium')}>documentElement</span>.
        Читать и менять тему в UI - через{' '}
        <Link
          href='/hooks/theme'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          useTheme
        </Link>
        . Один провайдер на корневой layout.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        При старте берётся значение из storage. Если записи нет - snapshot{' '}
        prefers-color-scheme (с записью в storage). Иначе - defaultTheme
        (light). Значения: Theme.Light и Theme.Dark.
      </Typography>
    </PageArticle>
  );
}
