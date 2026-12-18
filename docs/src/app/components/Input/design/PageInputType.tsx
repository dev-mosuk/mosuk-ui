'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputTypeConstants } from '@/app/components/Input/constants/PageInputType.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputType() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='type' className='scroll-mt-14'>Тип</Typography>

      <Demo>
        <PageInputTypePreview />
        <PageInputTypeCode />
      </Demo>
    </Section>
  );
}

function PageInputTypePreview() {
  // 0. Данные
  const types = PageInputTypeConstants;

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
              <div className={classNames('w-full')}>
                <Input
                  type={item.type}
                  size={9}
                  variant='outline'
                  placeholder={item.placeholder}
                  className={classNames('w-64')}
                />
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

function PageInputTypeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Input type='text' size={9} variant='outline' placeholder='Текст' />
      <Input type='password' size={9} variant='outline' placeholder='Пароль' />
      <Input type='email' size={9} variant='outline' placeholder='name@mosuk.ru' />
      <Input type='number' size={9} variant='outline' placeholder='0' />
      <Input type='tel' size={9} variant='outline' placeholder='+7' />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
