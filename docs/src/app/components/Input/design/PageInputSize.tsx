'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputSizeConstants } from '@/app/components/Input/constants/PageInputSize.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Размеры</Typography>

      <Demo>
        <PageInputSizePreview />
        <PageInputSizeCode />
      </Demo>
    </Section>
  );
}

function PageInputSizePreview() {
  // 0. Данные
  const sizes = PageInputSizeConstants;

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
                <Input
                  size={item.size}
                  variant='outline'
                  placeholder={item.name}
                  className={classNames('w-64')}
                />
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

function PageInputSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Input size={9} variant='outline' placeholder='Поле' />
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
