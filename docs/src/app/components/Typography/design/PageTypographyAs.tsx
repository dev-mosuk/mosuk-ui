'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageTypographyAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageTypographyAsPreview />
        <PageTypographyAsCode />
      </Demo>
    </Section>
  );
}

const AS_ITEMS = [
  { as: 'h3' as const, hint: "as='h3' (по умолчанию для type=h3)" },
  { as: 'span' as const, hint: "as='span'" },
  { as: 'div' as const, hint: "as='div'" },
] as const;

function PageTypographyAsPreview() {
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
                <Typography type='h3' variant='primary' as={item.as}>
                  Заголовок
                </Typography>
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

function PageTypographyAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Typography type='h3' variant='primary' as='h3'>
        Заголовок
      </Typography>
      <Typography type='h3' variant='primary' as='span'>
        Заголовок
      </Typography>
      <Typography type='h3' variant='primary' as='div'>
        Заголовок
      </Typography>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
