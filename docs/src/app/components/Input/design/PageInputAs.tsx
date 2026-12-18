'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputAsConstants } from '@/app/components/Input/constants/PageInputAs.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageInputAsPreview />
        <PageInputAsCode />
      </Demo>
    </Section>
  );
}

function PageInputAsPreview() {
  // 0. Данные
  const variants = PageInputAsConstants;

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
                {item.as === 'textarea' ? (
                  <Input
                    as='textarea'
                    size={9}
                    variant='outline'
                    placeholder={item.name}
                    className={classNames('w-64')}
                    rows={3}
                    style={{ height: 'auto', minHeight: '4.5rem' }}
                  />
                ) : (
                  <Input
                    as='input'
                    size={9}
                    variant='outline'
                    placeholder={item.name}
                    className={classNames('w-64')}
                  />
                )}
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

function PageInputAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Input as='input' size={9} variant='outline' placeholder='input' />
      <Input as='textarea' size={9} variant='outline' placeholder='textarea' rows={3} />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
