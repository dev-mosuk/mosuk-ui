'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageSeparatorBody() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='content' className='scroll-mt-14'>With Content</Typography>

      <Demo>
        <PageSeparatorBodyPreview />
        <PageSeparatorBodyCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  {
    title: 'Уведомления',
    description: 'Письма о заказах и статусе доставки.',
  },
  {
    title: 'Безопасность',
    description: 'Пароль, сессии и двухфакторный вход.',
  },
  {
    title: 'Язык',
    description: 'Язык интерфейса и формат даты.',
  },
] as const;

function PageSeparatorBodyPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <div
        className={classNames(
          'flex flex-col',
          'w-full max-w-md',
          'gap-4',
          'p-4',
          'rounded-2xl',
          'border border-gray-100',
          'bg-white',
        )}
      >
        <div className={classNames('flex flex-col', 'gap-1')}>
          <span className={classNames('text-sm', 'font-medium')}>Аккаунт</span>
          <span
            className={classNames('text-sm', 'text-gray-500', 'font-light')}
          >
            Управление профилем и предпочтениями.
          </span>
        </div>

        <Separator variant='secondary' />

        <ul className={classNames('flex flex-col', 'm-0', 'p-0', 'list-none')}>
          {ITEMS.map((item, index) => (
            <li key={index} className={classNames('flex flex-col')}>
              {index > 0 && <Separator variant='secondary' className='my-3' />}
              <div className={classNames('flex flex-col', 'gap-1')}>
                <span className={classNames('text-sm', 'font-medium')}>
                  {item.title}
                </span>
                <span
                  className={classNames(
                    'text-sm',
                    'text-gray-500',
                    'font-light',
                  )}
                >
                  {item.description}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Demo.Preview>
  );
}

function PageSeparatorBodyCode() {
  // 0. Данные
  const code = `
const items = [
  {
    title: 'Уведомления',
    description: 'Письма о заказах и статусе доставки.',
  },
  {
    title: 'Безопасность',
    description: 'Пароль, сессии и двухфакторный вход.',
  },
  {
    title: 'Язык',
    description: 'Язык интерфейса и формат даты.',
  },
] as const;

export default function Example() {
  return (
    <div
      className={classNames(
        'flex flex-col',
        'w-full max-w-md',
        'gap-4',
        'p-4',
        'rounded-2xl',
        'border border-gray-100',
        'bg-white',
      )}
    >
      <div className={classNames('flex flex-col', 'gap-1')}>
        <span className={classNames('text-sm', 'font-medium')}>Аккаунт</span>
        <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
          Управление профилем и предпочтениями.
        </span>
      </div>

      <Separator variant='secondary' />

      <ul className={classNames('flex flex-col', 'm-0', 'p-0', 'list-none')}>
        {items.map((item, index) => (
          <li key={index} className={classNames('flex flex-col')}>
            {index > 0 && <Separator variant='secondary' className='my-3' />}
            <div className={classNames('flex flex-col', 'gap-1')}>
              <span className={classNames('text-sm', 'font-medium')}>
                {item.title}
              </span>
              <span
                className={classNames('text-sm', 'text-gray-500', 'font-light')}
              >
                {item.description}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
