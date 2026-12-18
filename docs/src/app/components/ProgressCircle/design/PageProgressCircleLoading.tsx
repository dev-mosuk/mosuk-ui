'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageProgressCircleLoading() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='loading' className='scroll-mt-14'>Loading</Typography>

      <Demo>
        <PageProgressCircleLoadingPreview />
        <PageProgressCircleLoadingCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'value={48}', isLoading: false, value: 48 },
  { label: 'isLoading', isLoading: true, value: 0 },
] as const;

function PageProgressCircleLoadingPreview() {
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
              <div className={classNames('w-full')}>
                <ProgressCircle
                  value={item.value}
                  size={12}
                  isLoading={item.isLoading}
                  aria-label={item.label}
                >
                  <ProgressCircle.Indicator />
                </ProgressCircle>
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

function PageProgressCircleLoadingCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <ProgressCircle value={48} size={12} aria-label='Прогресс'>
        <ProgressCircle.Indicator />
      </ProgressCircle>

      <ProgressCircle isLoading size={12} aria-label='Загрузка'>
        <ProgressCircle.Indicator />
      </ProgressCircle>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
