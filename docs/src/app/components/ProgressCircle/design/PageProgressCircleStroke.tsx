'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageProgressCircleStrokeConstants } from '@/app/components/ProgressCircle/constants/PageProgressCircleStroke.constant';
import classNames from 'classnames';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageProgressCircleStroke() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='stroke' className='scroll-mt-14'>Stroke</Typography>

      <Demo>
        <PageProgressCircleStrokePreview />
        <PageProgressCircleStrokeCode />
      </Demo>
    </Section>
  );
}

function PageProgressCircleStrokePreview() {
  // 0. Данные
  const strokes = PageProgressCircleStrokeConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          stroke
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {strokes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <ProgressCircle
                  value={60}
                  size={12}
                  stroke={item.stroke}
                  aria-label={`stroke ${item.stroke}`}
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
                  {`stroke={${item.stroke}}`}
                </Typography>
              </div>
            </li>

            {index !== strokes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageProgressCircleStrokeCode() {
  // 0. Данные
  const code = `
const strokes = [0.5, 1, 2] as const;

export function Example() {
  return (
    <>
      {strokes.map((stroke, index) => (
        <ProgressCircle
          key={index}
          value={60}
          size={12}
          stroke={stroke}
          aria-label={\`stroke \${stroke}\`}
        >
          <ProgressCircle.Indicator />
        </ProgressCircle>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
