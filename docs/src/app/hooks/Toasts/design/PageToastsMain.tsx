'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { useToasts } from '@mosuk/ui/hooks/Toasts';

type PageToastsMainProps = {
  code: string;
};

export default function PageToastsMain(props: PageToastsMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>useToasts</Typography>

      <Demo>
        <PageToastsMainPreview />
        <PageToastsMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageToastsMainPreview() {
  // 0. Данные
  const { toast } = useToasts();

  // 1. Обработчики
  const handleShow = () => {
    toast.success('Заказ сохранён', {
      comment: 'Можно продолжить оформление',
      action: { children: 'Ок' },
    });
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Button
        onClick={handleShow}
        className={classNames(
          'group/button',
          'button-8',
          'action-fill-green-500',
          'duration-200',
          'hover:action-fill-green-600',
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
          toast.success
        </span>
      </Button>
    </Demo.Preview>
  );
}

function PageToastsMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
