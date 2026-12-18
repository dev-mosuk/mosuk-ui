'use client';

import { PageCodeLanguageConstants } from '@/app/components/Code/constants/PageCodeLanguage.constant';

import usePageCodeSyntax from '@/app/components/Code/hooks/usePageCodeSyntax.hook';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Code } from '@mosuk/ui/components/Code';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCodeLanguage() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='language' className='scroll-mt-14'>Language</Typography>

      <Demo>
        <PageCodeLanguagePreview />
        <PageCodeLanguageCode />
      </Demo>
    </Section>
  );
}

function PageCodeLanguagePreview() {
  // 0. Данные
  const languages = PageCodeLanguageConstants;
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
          language
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {languages.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div
                className={classNames(
                  'w-full min-w-0',
                  'overflow-hidden',
                  'rounded-lg',
                  'border border-gray-100 dark:border-zinc-900',
                )}
              >
                <Code
                  language={item.language}
                  code={item.code}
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

            {index !== languages.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageCodeLanguageCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Code language='tsx' code={'const n = 1;'} />
      <Code language='css' code={'.root { color: red; }'} />
      <Code language='bash' code={'npm install @mosuk/ui'} />
      <Code language='json' code={'{ "ok": true }'} />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
