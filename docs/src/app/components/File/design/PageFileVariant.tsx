'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFileVariantConstants } from '@/app/components/File/constants/PageFileVariant.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageFileVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variants
      </Typography>

      <Demo>
        <PageFileVariantPreview />
        <PageFileVariantCode />
      </Demo>
    </Section>
  );
}

function PageFileVariantPreview() {
  // 0. Данные
  const variants = PageFileVariantConstants;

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
          variant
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
                  size={12}
                  variant={item.variant}
                  name={`file.${item.extension}`}
                  extension={item.extension}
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
                  {item.variant}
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

function PageFileVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <File size={12} variant='primary' name='a.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={12} variant='secondary' name='b.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={12} variant='outline' name='c.pdf' extension='pdf'>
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
