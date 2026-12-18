'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFilePressConstants } from '@/app/components/File/constants/PageFilePress.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageFilePress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>
        Press
      </Typography>

      <Demo>
        <PageFilePressPreview />
        <PageFilePressCode />
      </Demo>
    </Section>
  );
}

function PageFilePressPreview() {
  // 0. Данные
  const presses = PageFilePressConstants;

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
          press
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {presses.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <File
                  as='button'
                  type='button'
                  size={12}
                  variant='secondary'
                  press={item.press}
                  name='report.pdf'
                  extension='pdf'
                  className={classNames('cursor-pointer')}
                >
                  <File.Fallback>
                    <File.Icon />
                  </File.Fallback>
                </File>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.press}
                </Typography>
              </div>
            </li>

            {index !== presses.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageFilePressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <File
      as='button'
      type='button'
      size={12}
      press='scale'
      name='report.pdf'
      extension='pdf'
      className={classNames('cursor-pointer')}
    >
      <File.Fallback>
        <File.Icon />
      </File.Fallback>
    </File>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
