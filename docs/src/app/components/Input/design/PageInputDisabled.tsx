'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputDisabledConstants } from '@/app/components/Input/constants/PageInputDisabled.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Состояния</Typography>

      <Demo>
        <PageInputDisabledPreview />
        <PageInputDisabledCode />
      </Demo>
    </Section>
  );
}

function PageInputDisabledPreview() {
  // 0. Данные
  const states = PageInputDisabledConstants;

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
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Input
                  size={9}
                  variant='outline'
                  placeholder={item.placeholder}
                  defaultValue={item.isReadOnly ? 'Только чтение' : undefined}
                  isDisabled={item.isDisabled}
                  isReadOnly={item.isReadOnly}
                  isDanger={item.isDanger}
                  isRequired={item.isRequired}
                  className={classNames('w-64')}
                />
              </div>

              <div className={classNames('w-100')}>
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

function PageInputDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Input size={9} variant='outline' placeholder='Disabled' isDisabled />
      <Input
        size={9}
        variant='outline'
        defaultValue='Только чтение'
        isReadOnly
      />
      <Input size={9} variant='outline' placeholder='Danger' isDanger />
      <Input size={9} variant='outline' placeholder='Required' isRequired />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
