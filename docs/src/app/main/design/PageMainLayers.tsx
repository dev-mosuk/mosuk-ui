'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageMainLayers() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='layers' className='scroll-mt-14'>
          CSS Layers
        </Typography>

        <Typography variant='tertiary' type='p2'>
          Каскад фиксирован: theme, base, mosuk-ui, components, utilities.
          Дефолт кнопки лежит в слое @mosuk/ui (CSS module компонента). Ваш
          module в @layer components и классы Tailwind в utilities всегда
          сильнее, без !important. Порядок подключения - в шаге «Подключите
          стили»{' '}
          <Link
            href='/overview/quick-start'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            быстрого старта
          </Link>
          . Фон html и скроллбар задаёт theme/html в бандле @mosuk/ui.
        </Typography>

        <Typography variant='tertiary' type='p2'>
          Практический пример: базовый вид{' '}
          <Link
            href='/components/button'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Button
          </Link>{' '}
          из module перекрывается утилитами вроде{' '}
          {`button-{n}`}, action-fill-* или токеном цвета. То же для Input и
          других контролов.
        </Typography>
      </Article>

      <Demo>
        <PageMainLayersPreview />
        <PageMainLayersCode />
      </Demo>
    </Section>
  );
}

function PageMainLayersPreview() {
  // 0. Данные
  const items = [
    {
      name: 'Дефолт',
      className: '',
      hint: 'только CSS module',
    },
    {
      name: 'Утилиты',
      className: 'button-7 action-fill-primary-500 text-white',
      hint: 'utilities сильнее слоя',
    },
  ];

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
          Слой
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
                <Button className={classNames(item.className)}>
                  {item.name}
                </Button>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.hint}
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

function PageMainLayersCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button>Дефолт</Button>

      <Button
        className={classNames(
          'button-12',
          'action-fill-primary-500 text-white',
        )}
      >
        Утилиты
      </Button>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
