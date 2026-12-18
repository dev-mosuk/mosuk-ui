'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageEmptyButtonsConstants } from '@/app/components/Empty/constants/PageEmptyButtons.constant';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageEmptyButtons() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='buttons' className='scroll-mt-14'>
        Buttons
      </Typography>

      <Demo>
        <PageEmptyButtonsPreview />
        <PageEmptyButtonsCode />
      </Demo>
    </Section>
  );
}

function PageEmptyButtonsPreview() {
  // 0. Данные
  const modes = PageEmptyButtonsConstants;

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
          CTA
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {modes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Empty className={classNames('w-full max-w-xl', 'h-64')}>
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>Ничего не найдено</Empty.Subject>
                  <Empty.Comment>
                    Измените фильтры или создайте первый элемент.
                  </Empty.Comment>
                  {item.mode === 'single' ? (
                    <Empty.Button>Создать</Empty.Button>
                  ) : (
                    <>
                      <Empty.Button variant='secondary'>Сбросить</Empty.Button>
                      <Empty.Button>Создать</Empty.Button>
                    </>
                  )}
                </Empty>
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

            {index !== modes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageEmptyButtonsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Empty className={classNames('h-64')}>
      <Empty.Icon>
        <Inbox strokeWidth={2} />
      </Empty.Icon>
      <Empty.Subject>Ничего не найдено</Empty.Subject>
      <Empty.Comment>
        Измените фильтры или создайте первый элемент.
      </Empty.Comment>
      <Empty.Button variant='secondary'>Сбросить</Empty.Button>
      <Empty.Button>Создать</Empty.Button>
    </Empty>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
