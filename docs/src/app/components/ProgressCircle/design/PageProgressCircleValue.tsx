'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageProgressCircleValue() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='value' className='scroll-mt-14'>Value Scale</Typography>

      <Demo>
        <PageProgressCircleValuePreview />
        <PageProgressCircleValueCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: '0-100 · value=48', min: 0, max: 100, value: 48 },
  { label: '0-10 · value=7', min: 0, max: 10, value: 7 },
  { label: '20-80 · value=50', min: 20, max: 80, value: 50 },
] as const;

function PageProgressCircleValuePreview() {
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
          шкала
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
                  min={item.min}
                  max={item.max}
                  value={item.value}
                  size={12}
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

function PageProgressCircleValueCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <ProgressCircle value={48} aria-label='0-100'>
        <ProgressCircle.Indicator />
      </ProgressCircle>

      <ProgressCircle min={0} max={10} value={7} aria-label='0-10'>
        <ProgressCircle.Indicator />
      </ProgressCircle>

      <ProgressCircle min={20} max={80} value={50} aria-label='20-80'>
        <ProgressCircle.Indicator />
      </ProgressCircle>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
