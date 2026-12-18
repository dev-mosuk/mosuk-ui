'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageSectionAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageSectionAsPreview />
        <PageSectionAsCode />
      </Demo>
    </Section>
  );
}

const AS_ITEMS = [
  { as: 'section' as const, hint: "as='section' (по умолчанию)" },
  { as: 'div' as const, hint: "as='div'" },
] as const;

function PageSectionAsPreview() {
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
                <Section as={item.as}>
                  <span className={classNames('text-sm', 'font-light')}>
                    Блок A
                  </span>
                  <span className={classNames('text-sm', 'font-light')}>
                    Блок B
                  </span>
                </Section>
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

function PageSectionAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Section as='section'>
        <span>Блок A</span>
        <span>Блок B</span>
      </Section>

      <Section as='div'>
        <span>Блок A</span>
        <span>Блок B</span>
      </Section>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
