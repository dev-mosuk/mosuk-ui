'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Counter } from '@mosuk/ui/components/Counter';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageCounterAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageCounterAsPreview />
        <PageCounterAsCode />
      </Demo>
    </Section>
  );
}

const AS_ITEMS = [
  { as: 'span' as const, hint: "as='span' (по умолчанию)" },
  { as: 'strong' as const, hint: "as='strong'" },
  { as: 'div' as const, hint: "as='div'" },
] as const;

function PageCounterAsPreview() {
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
              <div className={classNames('w-full')}>
                <Counter
                  as={item.as}
                  className={classNames('text-2xl')}
                  value={12990}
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

function PageCounterAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Counter as='span' className={classNames('text-2xl')} value={12990} />
      <Counter as='strong' className={classNames('text-2xl')} value={12990} />
      <Counter as='div' className={classNames('text-2xl')} value={12990} />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
