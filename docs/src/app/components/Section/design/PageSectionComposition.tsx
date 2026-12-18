'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSectionComposition() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='composition' className='scroll-mt-14'>Composition</Typography>

      <Demo>
        <PageSectionCompositionPreview />
        <PageSectionCompositionCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { title: 'Уведомления', description: 'Письма и push о заказах.' },
  { title: 'Безопасность', description: 'Пароль и сессии.' },
  { title: 'Язык', description: 'Интерфейс и формат даты.' },
] as const;

function PageSectionCompositionPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Section className={classNames('w-full max-w-md')}>
        <div className={classNames('flex flex-col', 'gap-1')}>
          <span className={classNames('text-sm', 'font-medium')}>Аккаунт</span>
          <span
            className={classNames('text-sm', 'text-gray-500', 'font-light')}
          >
            Управление профилем и предпочтениями.
          </span>
        </div>

        <ul
          className={classNames(
            'flex flex-col',
            'm-0',
            'p-0',
            'list-none',
            'gap-3',
          )}
        >
          {ITEMS.map((item, index) => (
            <li key={index} className={classNames('flex flex-col', 'gap-1')}>
              <span className={classNames('text-sm', 'font-medium')}>
                {item.title}
              </span>
              <span
                className={classNames('text-sm', 'text-gray-500', 'font-light')}
              >
                {item.description}
              </span>
            </li>
          ))}
        </ul>

        <button
          type='button'
          className={classNames(
            'self-start',
            'text-sm',
            'font-medium',
            'text-primary-500',
            'cursor-pointer',
          )}
        >
          Сохранить
        </button>
      </Section>
    </Demo.Preview>
  );
}

function PageSectionCompositionCode() {
  // 0. Данные
  const code = `
const items = [
  { title: 'Уведомления', description: 'Письма и push о заказах.' },
  { title: 'Безопасность', description: 'Пароль и сессии.' },
  { title: 'Язык', description: 'Интерфейс и формат даты.' },
] as const;

export default function Example() {
  return (
    <Section className={classNames('w-full max-w-md')}>
      <div className={classNames('flex flex-col', 'gap-1')}>
        <span className={classNames('text-sm', 'font-medium')}>Аккаунт</span>
        <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
          Управление профилем и предпочтениями.
        </span>
      </div>

      <ul className={classNames('flex flex-col', 'gap-3')}>
        {items.map((item, index) => (
          <li key={index} className={classNames('flex flex-col', 'gap-1')}>
            <span className={classNames('text-sm', 'font-medium')}>
              {item.title}
            </span>
            <span
              className={classNames('text-sm', 'text-gray-500', 'font-light')}
            >
              {item.description}
            </span>
          </li>
        ))}
      </ul>

      <button type='button' className={classNames('self-start', 'text-sm')}>
        Сохранить
      </button>
    </Section>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
