'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CircleMinus } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { useToasts } from '@mosuk/ui/hooks/Toasts';

export default function PageToastsOptions() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='options' className='scroll-mt-14'>Options</Typography>

      <Demo>
        <PageToastsOptionsPreview />
        <PageToastsOptionsCode />
      </Demo>
    </Section>
  );
}

function PageToastsOptionsPreview() {
  // 0. Данные
  const { toast } = useToasts();

  // 1. Обработчики
  const handleShow = () => {
    toast.warning('Медленная сеть', {
      comment: 'Повторите позже',
      icon: <CircleMinus strokeWidth={2} />,
      variant: 'secondary',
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
          'action-fill-yellow-500',
          'duration-200',
          'hover:action-fill-yellow-600',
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
          subject + comment + icon + action
        </span>
      </Button>
    </Demo.Preview>
  );
}

function PageToastsOptionsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const { toast } = useToasts();

  toast.warning('Медленная сеть', {
    comment: 'Повторите позже',
    icon: <CircleMinus strokeWidth={2} />,
    variant: 'secondary',
    action: { children: 'Ок' },
  });
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
