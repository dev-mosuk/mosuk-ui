'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonAsConstants } from '@/app/components/Button/constants/PageButtonAs.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        As
      </Typography>

      <Demo>
        <PageButtonAsPreview />
        <PageButtonAsCode />
      </Demo>
    </Section>
  );
}

function PageButtonAsPreview() {
  // 0. Данные
  const variants = PageButtonAsConstants;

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
          Тег
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Button
                  as={item.as as any}
                  size={7}
                  variant='primary'
                  {...(item.as === 'a' ? { href: '#' } : {})}
                >
                  {item.name}
                </Button>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.asHint}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageButtonAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button as='button' size={8} variant='primary'>
        Кнопка
      </Button>

      <Button as='a' href='#' size={8} variant='primary'>
        Ссылка
      </Button>

      <Button as='span' size={8} variant='primary'>
        Span
      </Button>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
