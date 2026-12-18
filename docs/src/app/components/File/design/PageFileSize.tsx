'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFileImageConstants } from '@/app/components/File/constants/PageFileImage.constant';
import { PageFileSizeConstants } from '@/app/components/File/constants/PageFileSize.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageFileSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>
        Sizes
      </Typography>

      <Demo>
        <PageFileSizePreview />
        <PageFileSizeCode />
      </Demo>
    </Section>
  );
}

function PageFileSizePreview() {
  // 0. Данные
  const sizes = PageFileSizeConstants;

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
              <div className={classNames('w-full')}>
                <File
                  size={item.size}
                  name='report.pdf'
                  extension='pdf'
                >
                  <File.View
                    src={PageFileImageConstants}
                    alt='report'
                  />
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

function PageFileSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <File size={8} name='a.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={10} name='b.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={14} name='c.pdf' extension='pdf'>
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
