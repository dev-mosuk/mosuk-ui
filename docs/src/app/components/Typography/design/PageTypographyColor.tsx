'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTypographyColorConstants } from '@/app/components/Typography/constants/PageTypographyColor.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageTypographyColor() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageTypographyColorPreview />
        <PageTypographyColorCode />
      </Demo>
    </Section>
  );
}

function PageTypographyColorPreview() {
  // 0. Данные
  const colors = PageTypographyColorConstants;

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
          variant
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {colors.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Typography type='p2' variant={item.color}>
                  Almost before we knew it, we had left the ground.
                </Typography>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.color}
                </Typography>
              </div>
            </li>

            {index !== colors.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTypographyColorCode() {
  // 0. Данные
  const code = `
const colors = [
  'primary',
  'secondary',
  'tertiary',
  'red',
  'green',
  'blue',
  'orange',
  'yellow',
] as const;

export function Example() {
  return (
    <>
      {colors.map((color, index) => (
        <Typography key={index} type='p2' variant={color}>
          Almost before we knew it, we had left the ground.
        </Typography>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
