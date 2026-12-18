'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTextareaDisabledConstants } from '@/app/components/Textarea/constants/PageTextareaDisabled.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { Fragment } from 'react/jsx-runtime';

export default function PageTextareaDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Состояния
      </Typography>

      <Demo>
        <PageTextareaDisabledPreview />
        <PageTextareaDisabledCode />
      </Demo>
    </Section>
  );
}

function PageTextareaDisabledPreview() {
  // 0. Данные
  const states = PageTextareaDisabledConstants;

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
          Prop
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {states.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Textarea
                  size={9}
                  variant='outline'
                  rows={2}
                  placeholder={item.placeholder}
                  defaultValue={
                    item.isReadOnly ? 'Только чтение' : undefined
                  }
                  isDisabled={item.isDisabled}
                  isReadOnly={item.isReadOnly}
                  isDanger={item.isDanger}
                  isRequired={item.isRequired}
                  className={classNames('w-80')}
                />
              </div>

              <div className={classNames('w-100 pt-2')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`${item.prop}={true}`}
                </Typography>
              </div>
            </li>

            {index !== states.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTextareaDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Textarea size={9} variant='outline' rows={2} placeholder='Disabled' isDisabled />
      <Textarea
        size={9}
        variant='outline'
        rows={2}
        defaultValue='Только чтение'
        isReadOnly
      />
      <Textarea size={9} variant='outline' rows={2} placeholder='Danger' isDanger />
      <Textarea size={9} variant='outline' rows={2} placeholder='Required' isRequired />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
