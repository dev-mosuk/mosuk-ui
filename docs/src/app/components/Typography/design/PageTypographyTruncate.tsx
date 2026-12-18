'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageTypographyTruncate() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='truncate' className='scroll-mt-14'>Truncate</Typography>

      <Demo>
        <PageTypographyTruncatePreview />
        <PageTypographyTruncateCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'обычный', isTruncate: false },
  { label: 'isTruncate', isTruncate: true },
] as const;

function PageTypographyTruncatePreview() {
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
          isTruncate
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-56', 'min-w-0')}>
                <Typography type='p2' isTruncate={item.isTruncate}>
                  Almost before we knew it, we had left the ground entirely.
                </Typography>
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

function PageTypographyTruncateCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <div className={classNames('w-56', 'min-w-0')}>
      <Typography type='p2'>
        Almost before we knew it, we had left the ground entirely.
      </Typography>
      <Typography type='p2' isTruncate>
        Almost before we knew it, we had left the ground entirely.
      </Typography>
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
