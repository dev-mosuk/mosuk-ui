'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputGroupPrefixConstants } from '@/app/components/InputGroup/constants/PageInputGroupPrefix.constant';
import classNames from 'classnames';
import { Search } from 'lucide-react';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputGroupPrefix() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='prefix' className='scroll-mt-14'>Prefix</Typography>

      <Demo>
        <PageInputGroupPrefixPreview />
        <PageInputGroupPrefixCode />
      </Demo>
    </Section>
  );
}

function PageInputGroupPrefixPreview() {
  // 0. Данные
  const items = PageInputGroupPrefixConstants;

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
          Prefix
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <InputGroup
                  size={9}
                  variant='outline'
                  className={classNames('w-64')}
                >
                  <InputGroup.Prefix>
                    {item.kind === 'icon' ? (
                      <Search strokeWidth={1.5} />
                    ) : (
                      item.label
                    )}
                  </InputGroup.Prefix>
                  <Input placeholder={item.placeholder} />
                </InputGroup>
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

            {index !== items.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageInputGroupPrefixCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>₽</InputGroup.Prefix>
        <Input placeholder='Сумма' />
      </InputGroup>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>https://</InputGroup.Prefix>
        <Input placeholder='mosuk.ru' />
      </InputGroup>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>
          <Search strokeWidth={1.5} />
        </InputGroup.Prefix>
        <Input placeholder='Поиск' />
      </InputGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
