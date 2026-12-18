import PageQuickStartStep2NextCode from '@/app/overview/quick-start/design/PageQuickStartStep2NextCode';
import { Article } from '@/shared/app/components/Article';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageQuickStartStep2() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='step-2' className='scroll-mt-14'>Подключите стили</Typography>

        <Typography variant='tertiary' type='p2'>
          Один импорт в корневом CSS. Пакет уже тянет Tailwind 4 - повторный{' '}
          <code>@import &quot;tailwindcss&quot;</code> / <code>@tailwind</code>{' '}
          не нужен и ломает{' '}
          <Link
            href='https://developer.mozilla.org/ru/docs/Web/CSS/Reference/At-rules/@layer'
            target='_blank'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            @layer
          </Link>
          .
        </Typography>
      </Article>

      <PageQuickStartStep2NextCode />
    </Section>
  );
}
