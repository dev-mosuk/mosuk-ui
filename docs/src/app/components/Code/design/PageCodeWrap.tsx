'use client';

import { PageCodeWrapConstants } from '@/app/components/Code/constants/PageCodeWrap.constant';

import { PageCodeSampleConstants } from '@/app/components/Code/constants/PageCodeSample.constant';

import usePageCodeSyntax from '@/app/components/Code/hooks/usePageCodeSyntax.hook';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Code } from '@mosuk/ui/components/Code';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCodeWrap() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='wrap' className='scroll-mt-14'>Wrap</Typography>

      <Demo>
        <PageCodeWrapPreview />
        <PageCodeWrapCode />
      </Demo>
    </Section>
  );
}

function PageCodeWrapPreview() {
  // 0. Данные
  const items = PageCodeWrapConstants;
  const syntax = usePageCodeSyntax();

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3', 'p-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          isWrapLongLines
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div
                className={classNames(
                  'w-full min-w-0 max-w-md',
                  'overflow-hidden',
                  'rounded-lg',
                  'border border-gray-100 dark:border-zinc-900',
                )}
              >
                <Code
                  language='tsx'
                  code={PageCodeSampleConstants.long}
                  isLineNumbers={false}
                  isWrapLongLines={item.isWrapLongLines}
                  syntax={syntax}
                />
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.label}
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

function PageCodeWrapCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const long =
    "const message = 'Very long line that should wrap when enabled';";

  return (
    <Code
      language='tsx'
      code={long}
      isLineNumbers={false}
      isWrapLongLines={true}
    />
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
