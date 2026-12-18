'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageSeparatorAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageSeparatorAsPreview />
        <PageSeparatorAsCode />
      </Demo>
    </Section>
  );
}

const AS_ITEMS = [
  { as: 'hr' as const, hint: "as='hr' (по умолчанию)" },
  { as: 'div' as const, hint: "as='div'" },
];

function PageSeparatorAsPreview() {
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
                <div className={classNames('flex flex-col', 'gap-3')}>
                  <span className={classNames('text-sm', 'font-light')}>
                    Сверху
                  </span>
                  <Separator as={item.as} variant='primary' />
                  <span className={classNames('text-sm', 'font-light')}>
                    Снизу
                  </span>
                </div>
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

function PageSeparatorAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <div className={classNames('flex flex-col', 'gap-3')}>
        <span className={classNames('text-sm', 'font-light')}>Сверху</span>
        <Separator as='hr' variant='primary' />
        <span className={classNames('text-sm', 'font-light')}>Снизу</span>
      </div>

      <div className={classNames('flex flex-col', 'gap-3')}>
        <span className={classNames('text-sm', 'font-light')}>Сверху</span>
        <Separator as='div' variant='primary' />
        <span className={classNames('text-sm', 'font-light')}>Снизу</span>
      </div>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
