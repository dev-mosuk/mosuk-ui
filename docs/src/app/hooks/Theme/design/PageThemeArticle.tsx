'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageThemeArticle() {
  // 0. Рендер
  return (
    <PageArticle title='useTheme'>
      <Typography variant='tertiary' type='p3'>
        useTheme читает контекст{' '}
        <Link
          href='/providers/theme'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          ThemeProvider
        </Link>
        : текущую тему и setTheme. Хуком пользуются в клиентских компонентах для
        переключателя темы. Снаружи провайдера хук бросает ошибку useTheme must
        be used within {'<ThemeProvider>'}.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Возвращает theme и setTheme. Enum - Theme или useTheme.ENUMS.Theme
        (light / dark). Отдельного toggle в kit нет - переключайте через
        setTheme.
      </Typography>
    </PageArticle>
  );
}
