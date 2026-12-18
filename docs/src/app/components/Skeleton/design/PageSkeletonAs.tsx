'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageSkeletonAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageSkeletonAsPreview />
        <PageSkeletonAsCode />
      </Demo>
    </Section>
  );
}

const AS_ITEMS = [
  { as: 'div' as const, hint: "as='div' (по умолчанию)" },
  { as: 'span' as const, hint: "as='span'" },
] as const;

function PageSkeletonAsPreview() {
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
          as
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {AS_ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <Skeleton
                  as={item.as}
                  className={classNames('w-full h-4', 'rounded-full')}
                />
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.hint}
                </Typography>
              </div>
            </li>

            {index !== AS_ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageSkeletonAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Skeleton
        as='div'
        className={classNames('w-full h-4', 'rounded-full')}
      />
      <Skeleton
        as='span'
        className={classNames('w-full h-4', 'rounded-full')}
      />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
