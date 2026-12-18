'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageScrollShadowLinesConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowLines.constant';
import { PageScrollShadowOrientationConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowOrientation.constant';
import classNames from 'classnames';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageScrollShadowOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>Orientation</Typography>

      <Demo>
        <PageScrollShadowOrientationPreview />
        <PageScrollShadowOrientationCode />
      </Demo>
    </Section>
  );
}

function PageScrollShadowOrientationPreview() {
  // 0. Данные
  const orientations = PageScrollShadowOrientationConstants;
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
          orientation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {orientations.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                {item.orientation === 'vertical' ? (
                  <ScrollShadow
                    orientation='vertical'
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
                ) : (
                  <ScrollShadow
                    orientation='horizontal'
                    className={classNames('w-full', 'h-14')}
                  >
                    <ul
                      className={classNames(
                        'flex flex-row gap-3',
                        'p-3',
                        'whitespace-nowrap',
                      )}
                    >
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
                )}
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.orientation}
                </Typography>
              </div>
            </li>

            {index !== orientations.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageScrollShadowOrientationCode() {
  // 0. Данные
  const code = `
const lines = Array.from({ length: 12 }, (_, index) => \`Строка \${index + 1}\`);

export default function Example() {
  return (
    <>
      <ScrollShadow orientation='vertical' className={classNames('w-64', 'h-40')}>
        <ul className={classNames('flex flex-col gap-2', 'p-3')}>
          {lines.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      </ScrollShadow>

      <ScrollShadow
        orientation='horizontal'
        className={classNames('w-full', 'h-14')}
      >
        <ul className={classNames('flex flex-row gap-3', 'p-3', 'whitespace-nowrap')}>
          {lines.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      </ScrollShadow>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
