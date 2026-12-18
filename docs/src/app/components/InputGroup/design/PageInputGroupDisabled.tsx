'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputGroupDisabledConstants } from '@/app/components/InputGroup/constants/PageInputGroupDisabled.constant';
import classNames from 'classnames';
import { Search } from 'lucide-react';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputGroupDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageInputGroupDisabledPreview />
        <PageInputGroupDisabledCode />
      </Demo>
    </Section>
  );
}

function PageInputGroupDisabledPreview() {
  // 0. Данные
  const states = PageInputGroupDisabledConstants;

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
          isDisabled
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
                <InputGroup
                  size={9}
                  variant='outline'
                  isDisabled={item.isDisabled || undefined}
                  className={classNames('w-64')}
                >
                  <InputGroup.Prefix>
                    <Search strokeWidth={1.5} />
                  </InputGroup.Prefix>
                  <Input placeholder={item.name} />
                </InputGroup>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.isDisabled ? 'true' : 'false'}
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

function PageInputGroupDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>
          <Search strokeWidth={1.5} />
        </InputGroup.Prefix>
        <Input placeholder='Активно' />
      </InputGroup>
      <InputGroup size={9} variant='outline' isDisabled>
        <InputGroup.Prefix>
          <Search strokeWidth={1.5} />
        </InputGroup.Prefix>
        <Input placeholder='Отключено' />
      </InputGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
