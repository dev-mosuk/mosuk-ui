'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFileAsConstants } from '@/app/components/File/constants/PageFileAs.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageFileAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        Полиморфность
      </Typography>

      <Demo>
        <PageFileAsPreview />
        <PageFileAsCode />
      </Demo>
    </Section>
  );
}

function PageFileAsPreview() {
  // 0. Данные
  const variants = PageFileAsConstants;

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
          Тег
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
                <File
                  as={item.as as 'div' | 'button' | 'a'}
                  size={12}
                  press={item.as === 'div' ? 'none' : 'scale'}
                  name='report.pdf'
                  extension='pdf'
                  className={classNames(item.as !== 'div' && 'cursor-pointer')}
                  {...(item.as === 'a' ? { href: '#' } : {})}
                  {...(item.as === 'button' ? { type: 'button' } : {})}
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

function PageFileAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <File size={12} name='report.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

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

      <File
        as='a'
        href='#'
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
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
