'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonDisabledConstants } from '@/app/components/Button/constants/PageButtonDisabled.constant';
import classNames from 'classnames';
import { LoaderCircle } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageButtonDisabledPreview />
        <PageButtonDisabledCode />
      </Demo>
    </Section>
  );
}

function PageButtonDisabledPreview() {
  // 0. Данные
  const states = PageButtonDisabledConstants;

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
                <Button
                  size={8}
                  variant='secondary'
                  isDisabled={item.isDisabled}
                  isLoading={item.isLoading}
                >
                  {item.isLoading && (
                    <LoaderCircle
                      strokeWidth={1.5}
                      className={classNames('animate-spin')}
                    />
                  )}
                  {item.name}
                </Button>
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

function PageButtonDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button size={8} variant='secondary' isDisabled>
        Disabled
      </Button>

      <Button size={8} variant='secondary' isLoading>
        <LoaderCircle strokeWidth={1.5} className='animate-spin' />
        Loading
      </Button>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
