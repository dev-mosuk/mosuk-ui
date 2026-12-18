'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonFormatConstants } from '@/app/components/Button/constants/PageButtonFormat.constant';
import classNames from 'classnames';
import { MessageCircleQuestion } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonFormat() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='format' className='scroll-mt-14'>
        Format
      </Typography>

      <Demo>
        <PageButtonFormatPreview />
        <PageButtonFormatCode />
      </Demo>
    </Section>
  );
}

function PageButtonFormatPreview() {
  // 0. Данные
  const formats = PageButtonFormatConstants;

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
          format
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {formats.map((item, index) => (
          <Fragment key={item.format}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                {item.format === 'icon' ? (
                  <Button size={8} format='icon' variant='primary'>
                    <MessageCircleQuestion strokeWidth={2} />
                  </Button>
                ) : (
                  <Button size={8} format='button' variant='primary'>
                    Кнопка
                  </Button>
                )}
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`format="${item.format}"`}
                </Typography>
              </div>
            </li>

            {index !== formats.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageButtonFormatCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button format="button" variant="primary">
        Кнопка
      </Button>

      <Button format="icon" variant="primary">
        <MessageCircleQuestion strokeWidth={2} />
      </Button>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
