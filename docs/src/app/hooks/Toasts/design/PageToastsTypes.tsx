'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { useToasts } from '@mosuk/ui/hooks/Toasts';

export default function PageToastsTypes() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='types' className='scroll-mt-14'>Types</Typography>

      <Demo>
        <PageToastsTypesPreview />
        <PageToastsTypesCode />
      </Demo>
    </Section>
  );
}

function PageToastsTypesPreview() {
  // 0. Данные
  const { toast } = useToasts();

  const actions = [
    {
      label: 'default',
      className: 'action-fill-blue-500 hover:action-fill-blue-600',
      onClick: () =>
        toast.default('Справка', {
          comment: 'Это уведомление типа default',
          action: { children: 'Ок' },
        }),
    },
    {
      label: 'primary',
      className: 'action-fill-primary-500 hover:action-fill-primary-600',
      onClick: () =>
        toast.primary('Акцент', {
          comment: 'Это уведомление типа primary',
          action: { children: 'Ок' },
        }),
    },
    {
      label: 'success',
      className: 'action-fill-green-500 hover:action-fill-green-600',
      onClick: () =>
        toast.success('Успех', {
          comment: 'Действие выполнено',
          action: { children: 'Ок' },
        }),
    },
    {
      label: 'warning',
      className: 'action-fill-yellow-500 hover:action-fill-yellow-600',
      onClick: () =>
        toast.warning('Внимание', {
          comment: 'Проверьте введённые данные',
          action: { children: 'Ок' },
        }),
    },
    {
      label: 'danger',
      className: 'action-fill-red-500 hover:action-fill-red-600',
      onClick: () =>
        toast.danger('Ошибка', {
          comment: 'Не удалось выполнить действие',
          action: { children: 'Ок' },
        }),
    },
  ];

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-wrap items-center justify-center',
        'gap-2',
        'h-48',
        'px-6',
      )}
    >
      {actions.map((item, index) => (
        <Button
          key={index}
          onClick={item.onClick}
          className={classNames(
            'group/button',
            'button-8',
            item.className,
            'duration-200',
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
            {item.label}
          </span>
        </Button>
      ))}
    </Demo.Preview>
  );
}

function PageToastsTypesCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const { toast } = useToasts();

  toast.default('Справка', {
    comment: 'Это уведомление типа default',
    action: { children: 'Ок' },
  });

  toast.accent('Акцент', {
    comment: 'Это уведомление типа accent',
    action: { children: 'Ок' },
  });

  toast.success('Успех', {
    comment: 'Действие выполнено',
    action: { children: 'Ок' },
  });

  toast.warning('Внимание', {
    comment: 'Проверьте введённые данные',
    action: { children: 'Ок' },
  });

  toast.danger('Ошибка', {
    comment: 'Не удалось выполнить действие',
    action: { children: 'Ок' },
  });
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
