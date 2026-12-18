'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFileIconConstants } from '@/app/components/File/constants/PageFileIcon.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageFileIcon() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='icon' className='scroll-mt-14'>
        Icon
      </Typography>

      <Demo>
        <PageFileIconPreview />
        <PageFileIconCode />
      </Demo>
    </Section>
  );
}

function PageFileIconPreview() {
  // 0. Данные
  const items = PageFileIconConstants;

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
          extension
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                {item.mode === 'fallback' && (
                  <File
                    size={12}
                    name={item.fileName}
                    extension={item.extension}
                  >
                    <File.Fallback>
                      <File.Icon />
                    </File.Fallback>
                  </File>
                )}

                {item.mode === 'broken' && (
                  <File
                    size={12}
                    name={item.fileName}
                    extension={item.extension}
                  >
                    <File.View src='/broken-file.png' alt='cover' />
                    <File.Fallback>
                      <File.Icon />
                    </File.Fallback>
                  </File>
                )}
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.name}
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

function PageFileIconCode() {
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

      <File size={12} name='brief.docx' extension='docx'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={12} name='cover.png' extension='png'>
        <File.View src='/broken-file.png' alt='cover' />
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
