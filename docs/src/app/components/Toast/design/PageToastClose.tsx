'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Cookie } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';

export default function PageToastClose() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='close' className='scroll-mt-14'>Close</Typography>

      <Demo>
        <PageToastClosePreview />
        <PageToastCloseCode />
      </Demo>
    </Section>
  );
}

function PageToastClosePreview() {
  // 0. Обработчики
  const handleShow = () => {
    toastsService.custom(
      <Toast
        className={classNames(
          'block',
          'p-3 lg:p-4',
          'bg-white',
          'border border-gray-100',
          'shadow-2xl shadow-gray-200/50',
          'scale-100',
          'cursor-default',
          'hover:scale-100',
        )}
      >
        <article className={classNames('flex gap-2.5')}>
          <Cookie
            strokeWidth={2}
            className={classNames(
              'size-4 min-w-4 min-h-4',
              'mt-0.5',
              'text-primary-500',
            )}
            aria-hidden={true}
          />

          <div className={classNames('flex flex-col gap-1')}>
            <span className={classNames('text-sm', 'text-black font-normal')}>
              Используем куки
            </span>

            <p
              className={classNames(
                'text-xs',
                'text-black font-light',
                'leading-relaxed',
              )}
            >
              Это чтобы сайт работал лучше. Оставаясь с нами, вы соглашаетесь на
              использование файлов куки.
            </p>
          </div>
        </article>

        <nav
          className={classNames(
            'flex items-center justify-end gap-2',
            'w-full',
            'mt-4',
          )}
        >
          <Toast.Close as={Button} variant='primary' size={8}>
            Хорошо
          </Toast.Close>
        </nav>
      </Toast>,
    );
  };

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Button onClick={handleShow} variant='primary' size={8}>
        Toast с Close
      </Button>
    </Demo.Preview>
  );
}

function PageToastCloseCode() {
  // 0. Данные
  const code = `
toastsService.custom(
  <Toast
    className={classNames(
      'block',
      'p-3 lg:p-4',
      'bg-white',
      'border border-gray-100',
      'shadow-2xl shadow-gray-200/50',
      'scale-100',
      'cursor-default',
      'hover:scale-100',
    )}
  >
    <article className={classNames('flex gap-2.5')}>
      <Cookie
        strokeWidth={2}
        className={classNames(
          'size-4 min-w-4 min-h-4',
          'mt-0.5',
          'text-primary-500',
        )}
        aria-hidden={true}
      />
      <div className={classNames('flex flex-col gap-1')}>
        <span className={classNames('text-sm', 'text-black font-normal')}>
          Используем куки
        </span>
        <p
          className={classNames(
            'text-xs',
            'text-black font-light',
            'leading-relaxed',
          )}
        >
          Это чтобы сайт работал лучше. Оставаясь с нами, вы соглашаетесь на
          использование файлов куки.
        </p>
      </div>
    </article>
    <nav
      className={classNames(
        'flex items-center justify-end gap-2',
        'w-full',
        'mt-4',
      )}
    >
      <Toast.Close as={Button} variant='primary' size={8}>
        Хорошо
      </Toast.Close>
    </nav>
  </Toast>,
);`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
