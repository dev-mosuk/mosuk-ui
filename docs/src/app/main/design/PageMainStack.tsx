'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';
import { Button } from '@mosuk/ui/components/Button';
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';

export default function PageMainStack() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='stack' className='scroll-mt-14'>Слой продукта</Typography>

        <Typography variant='tertiary' type='p2'>
          Кроме контролов есть обвязка приложения. Алерты: компонент{' '}
          <Link
            href='/components/toast'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Toast
          </Link>
          ,{' '}
          <Link
            href='/hooks/toasts'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            hook
          </Link>
          ,{' '}
          <Link
            href='/providers/toasts'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            provider
          </Link>{' '}
          и{' '}
          <Link
            href='/services/toasts'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            service
          </Link>
          . Хранение -{' '}
          <Link
            href='/hooks/storage/cookie'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            cookie
          </Link>{' '}
          и{' '}
          <Link
            href='/hooks/storage/local'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            local
          </Link>{' '}
          через hooks, те же варианты в{' '}
          <Link
            href='/services/storage/cookie'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            services
          </Link>
          .
        </Typography>

        <Typography variant='tertiary' type='p2'>
          Отдельно - готовые интеграции:{' '}
          <Link
            href='/components/tbank-terminal'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            T-Bank Terminal
          </Link>
          ,{' '}
          <Link
            href='/blocks/yandex-map'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Яндекс.Карты
          </Link>{' '}
          и{' '}
          <Link
            href='/providers/yandex-metrika'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Метрика
          </Link>
          .
        </Typography>
      </Article>

      <Demo>
        <PageMainStackPreview />
        <PageMainStackCode />
      </Demo>
    </Section>
  );
}

function PageMainStackPreview() {
  // 0. Обработчики
  const handleShow = () => {
    toastsService.custom(
      <Toast>
        <span className={classNames('text-sm', 'font-light')}>
          Toast из @mosuk/ui/services/toasts
        </span>
      </Toast>,
    );
  };

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Button
        onClick={handleShow}
        className={classNames(
          'group/button',
          'button-8',
          'action-fill-primary-500',
          'duration-200',
          'hover:action-fill-primary-600',
        )}
      >
        <span
          className={classNames(
            'text-white',
            'font-light',
            'duration-200',
            'group-hover/button:text-white',
          )}
        >
          Показать Toast
        </span>
      </Button>
    </Demo.Preview>
  );
}

function PageMainStackCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Button
      onClick={() => {
        toastsService.custom(
          <Toast>Заказ сохранён</Toast>,
        );
      }}
    >
      Показать Toast
    </Button>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
