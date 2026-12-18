'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTextareaRowsConstants } from '@/app/components/Textarea/constants/PageTextareaRows.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { Fragment } from 'react/jsx-runtime';

export default function PageTextareaRows() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='rows' className='scroll-mt-14'>
        Rows
      </Typography>

      <Demo>
        <PageTextareaRowsPreview />
        <PageTextareaRowsCode />
      </Demo>
    </Section>
  );
}

function PageTextareaRowsPreview() {
  // 0. Данные
  const rows = PageTextareaRowsConstants;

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
          rows
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {rows.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Textarea
                  size={9}
                  variant='outline'
                  rows={item.rows}
                  placeholder={item.name}
                  className={classNames('w-80')}
                />
              </div>

              <div className={classNames('w-100 pt-2')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`rows={${item.rows}}`}
                </Typography>
              </div>
            </li>

            {index !== rows.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTextareaRowsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Textarea size={9} variant='outline' rows={2} placeholder='2 строки' />
      <Textarea size={9} variant='outline' rows={3} placeholder='3 строки' />
      <Textarea size={9} variant='outline' rows={5} placeholder='5 строк' />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
