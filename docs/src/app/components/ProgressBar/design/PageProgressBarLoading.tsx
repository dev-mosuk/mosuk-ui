'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageProgressBarLoading() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='loading' className='scroll-mt-14'>Loading</Typography>

      <Demo>
        <PageProgressBarLoadingPreview />
        <PageProgressBarLoadingCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'value={48}', isLoading: false, value: 48 },
  { label: 'isLoading', isLoading: true, value: 0 },
] as const;

function PageProgressBarLoadingPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          режим
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <ProgressBar
                  value={item.value}
                  size={2}
                  isLoading={item.isLoading}
                  aria-label={item.label}
                >
                  <ProgressBar.Indicator />
                </ProgressBar>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.label}
                </Typography>
              </div>
            </li>

            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageProgressBarLoadingCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <ProgressBar value={48} size={2} aria-label='Прогресс'>
        <ProgressBar.Indicator />
      </ProgressBar>

      <ProgressBar isLoading size={2} aria-label='Загрузка'>
        <ProgressBar.Indicator />
      </ProgressBar>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
