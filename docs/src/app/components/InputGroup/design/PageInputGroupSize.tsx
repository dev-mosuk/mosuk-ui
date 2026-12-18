'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputGroupSizeConstants } from '@/app/components/InputGroup/constants/PageInputGroupSize.constant';
import classNames from 'classnames';
import { Search } from 'lucide-react';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputGroupSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Size</Typography>

      <Demo>
        <PageInputGroupSizePreview />
        <PageInputGroupSizeCode />
      </Demo>
    </Section>
  );
}

function PageInputGroupSizePreview() {
  // 0. Данные
  const sizes = PageInputGroupSizeConstants;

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
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <InputGroup
                  size={item.size}
                  variant='outline'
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
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageInputGroupSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <InputGroup size={9} variant='outline'>
      <InputGroup.Prefix>
        <Search strokeWidth={1.5} />
      </InputGroup.Prefix>
      <Input placeholder='Поле' />
    </InputGroup>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
