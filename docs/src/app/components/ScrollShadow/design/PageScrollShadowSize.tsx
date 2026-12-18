'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageScrollShadowLinesConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowLines.constant';
import { PageScrollShadowSizeConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowSize.constant';
import classNames from 'classnames';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageScrollShadowSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageScrollShadowSizePreview />
        <PageScrollShadowSizeCode />
      </Demo>
    </Section>
  );
}

function PageScrollShadowSizePreview() {
  // 0. Данные
  const sizes = PageScrollShadowSizeConstants;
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
              <div className={classNames('w-full', 'max-w-md')}>
                <ScrollShadow
                  size={item.size}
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

function PageScrollShadowSizeCode() {
  // 0. Данные
  const code = `
const sizes = [20, 40, 80] as const;
const lines = Array.from({ length: 12 }, (_, index) => \`Строка \${index + 1}\`);

export function Example() {
  return (
    <>
      {sizes.map((size, index) => (
        <ScrollShadow
          key={index}
          size={size}
          className={classNames('w-64', 'h-40')}
        >
          <ul className={classNames('flex flex-col gap-2', 'p-3')}>
            {lines.map((line, lineIndex) => (
              <li key={lineIndex}>{line}</li>
            ))}
          </ul>
        </ScrollShadow>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
