'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageChipDisabledConstants } from '@/app/components/Chip/constants/PageChipDisabled.constant';
import classNames from 'classnames';
import { LoaderCircle } from 'lucide-react';
import { Chip } from '@mosuk/ui/components/Chip';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageChipDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageChipDisabledPreview />
        <PageChipDisabledCode />
      </Demo>
    </Section>
  );
}

function PageChipDisabledPreview() {
  // 0. Данные
  const states = PageChipDisabledConstants;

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
                <Chip
                  as='button'
                  size={6}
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
                </Chip>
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

function PageChipDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Chip as='button' isDisabled>
        Disabled
      </Chip>
      <Chip as='button' isLoading>
        <LoaderCircle strokeWidth={1.5} className='animate-spin' />
        Loading
      </Chip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
