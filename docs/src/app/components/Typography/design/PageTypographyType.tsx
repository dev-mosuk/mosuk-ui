'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTypographyTypeConstants } from '@/app/components/Typography/constants/PageTypographyType.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageTypographyType() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='type' className='scroll-mt-14'>Scale</Typography>

      <Demo>
        <PageTypographyTypePreview />
        <PageTypographyTypeCode />
      </Demo>
    </Section>
  );
}

function PageTypographyTypePreview() {
  // 0. Данные
  const types = PageTypographyTypeConstants;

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
          type
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {types.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'min-w-0')}>
                <Typography type={item.type} variant='primary'>
                  {item.type.toUpperCase()} Almost before we knew it
                </Typography>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.type}
                </Typography>
              </div>
            </li>

            {index !== types.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTypographyTypeCode() {
  // 0. Данные
  const code = `
const types = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p1', 'p2', 'p3', 'p4', 'p5', 'p6',
] as const;

export function Example() {
  return (
    <>
      {types.map((type, index) => (
        <Typography key={index} type={type} variant='primary'>
          {type.toUpperCase()} Almost before we knew it
        </Typography>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
