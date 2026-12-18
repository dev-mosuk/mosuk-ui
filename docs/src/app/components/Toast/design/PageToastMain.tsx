'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CircleCheck } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';

type PageToastMainProps = {
  code: string;
};

export default function PageToastMain(props: PageToastMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Toast</Typography>

      <Demo>
        <PageToastMainPreview />
        <PageToastMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageToastMainPreview() {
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
          <CircleCheck
            strokeWidth={2}
            className={classNames(
              'size-4 min-w-4 min-h-4',
              'mt-0.5',
              'text-green-500',
            )}
            aria-hidden={true}
          />

          <div className={classNames('flex flex-col gap-1')}>
            <span className={classNames('text-sm', 'text-black font-normal')}>
              Заказ сохранён
            </span>

            <p
              className={classNames(
                'text-xs',
                'text-black font-light',
                'leading-relaxed',
              )}
            >
              Можно продолжить оформление. Мы отправили подтверждение на почту.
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
          <Toast.Close
            as={Button}
            variant='primary'
            size={8}
            className={classNames('bg-green-500', 'hover:bg-green-600')}
          >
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
        Показать Toast
      </Button>
    </Demo.Preview>
  );
}

function PageToastMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
