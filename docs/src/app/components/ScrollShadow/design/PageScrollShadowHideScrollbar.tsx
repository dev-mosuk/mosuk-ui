'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageScrollShadowLinesConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowLines.constant';
import classNames from 'classnames';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageScrollShadowHideScrollbar() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='hide-scrollbar' className='scroll-mt-14'>Hide Scrollbar</Typography>

      <Demo>
        <PageScrollShadowHideScrollbarPreview />
        <PageScrollShadowHideScrollbarCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: '0 (hidden)', scrollbar: 0 },
  { label: '2', scrollbar: 2 },
] as const;

function PageScrollShadowHideScrollbarPreview() {
  // 0. Данные
  const lines = PageScrollShadowLinesConstants;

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
          scrollbar
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <ScrollShadow
                  scrollbar={item.scrollbar}
                  className={classNames('w-64', 'h-40')}
                >
                  <ul className={classNames('flex flex-col gap-2', 'p-3')}>
                    {lines.map((line, lineIndex) => (
                      <li
                        key={lineIndex}
                        className={classNames('text-sm', 'font-light')}
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </ScrollShadow>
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

            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageScrollShadowHideScrollbarCode() {
  // 0. Данные
  const code = `
const lines = Array.from({ length: 12 }, (_, index) => \`Строка \${index + 1}\`);

export default function Example() {
  return (
    <ScrollShadow
      scrollbar={0}
      className={classNames('w-64', 'h-40')}
    >
      <ul className={classNames('flex flex-col gap-2', 'p-3')}>
        {lines.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </ScrollShadow>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
