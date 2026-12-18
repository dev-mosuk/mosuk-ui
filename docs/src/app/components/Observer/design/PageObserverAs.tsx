'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageObserverAsConstants } from '@/app/components/Observer/constants/PageObserverAs.constant';
import classNames from 'classnames';
import { Observer } from '@mosuk/ui/components/Observer';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react';

export default function PageObserverAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageObserverAsPreview />
        <PageObserverAsCode />
      </Demo>
    </Section>
  );
}

function PageObserverAsPreview() {
  // 0. Данные
  const variants = PageObserverAsConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          relative-родитель
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          as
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
                <div
                  className={classNames(
                    'relative',
                    'flex items-center',
                    'h-16',
                    'px-3',
                    'bg-gray-100',
                    'rounded-lg',
                    'text-sm',
                    'font-light',
                  )}
                >
                  {item.name}
                  <Observer as={item.as as 'aside' | 'div'} />
                </div>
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

function PageObserverAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <div className="relative">
        <Observer as="aside" />
      </div>

      <div className="relative">
        <Observer as="div" />
      </div>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
