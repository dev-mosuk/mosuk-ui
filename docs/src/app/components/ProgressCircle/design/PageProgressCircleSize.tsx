'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageProgressCircleSizeConstants } from '@/app/components/ProgressCircle/constants/PageProgressCircleSize.constant';
import classNames from 'classnames';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageProgressCircleSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageProgressCircleSizePreview />
        <PageProgressCircleSizeCode />
      </Demo>
    </Section>
  );
}

function PageProgressCircleSizePreview() {
  // 0. Данные
  const sizes = PageProgressCircleSizeConstants;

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
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <ProgressCircle
                  value={60}
                  size={item.size}
                  aria-label={`size ${item.size}`}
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
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageProgressCircleSizeCode() {
  // 0. Данные
  const code = `
const sizes = [8, 12, 16] as const;

export function Example() {
  return (
    <>
      {sizes.map((size, index) => (
        <ProgressCircle
          key={index}
          value={60}
          size={size}
          aria-label={\`size \${size}\`}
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
