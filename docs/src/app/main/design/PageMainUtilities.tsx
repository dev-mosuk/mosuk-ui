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

export default function PageMainUtilities() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='utilities' className='scroll-mt-14'>
          Стиль через утилиты
        </Typography>

        <Typography variant='tertiary' type='p2'>
          У Button нет пропов variant, size и color. Анатомия - в CSS module,
          внешность - в className. Размер: {`button-{n}`}. Вид: action-fill,
          action-glass, action-outline плюс токен цвета. Живые комбинации - в
          секциях размера, стиля и цвета на странице{' '}
          <Link
            href='/components/button'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Button
          </Link>
          .
        </Typography>

        <Typography variant='tertiary' type='p2'>
          Пакет сам импортирует Tailwind и тему. Обычный @tailwind в проекте
          лучше не дублировать - об этом в{' '}
          <Link
            href='/overview/quick-start'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            быстром старте
          </Link>
          . Primary переопределяется CSS-переменными после @import «@mosuk/ui»,
          шаг «Переопределите цвета» там же.
        </Typography>
      </Article>

      <Demo>
        <PageMainUtilitiesPreview />
        <PageMainUtilitiesCode />
      </Demo>
    </Section>
  );
}

function PageMainUtilitiesPreview() {
  // 0. Данные
  const items = [
    {
      name: 'Fill',
      className: 'action-fill-primary-500 text-white',
    },
    {
      name: 'Glass',
      className: 'action-glass-primary-300 text-primary-500',
    },
    {
      name: 'Outline',
      className: 'action-outline-primary-500 text-primary-500',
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
          Классы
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
                <Button className={classNames('button-7', item.className)}>
                  {item.name}
                </Button>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.className}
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

function PageMainUtilitiesCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Button
      className={classNames(
        'button-8',
        'action-fill-primary-500 text-white',
      )}
    >
      Fill
    </Button>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
