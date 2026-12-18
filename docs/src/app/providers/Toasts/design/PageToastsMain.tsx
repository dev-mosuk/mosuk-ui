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
      <Typography type='h4' id='main' className='scroll-mt-14'>ToastsProvider</Typography>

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

  const actions = [
    {
      label: 'Default',
      className: 'action-fill-blue-500 hover:action-fill-blue-600',
      onClick: () =>
        toast.default('Сообщение для справки', {
          comment: 'Подробности можно посмотреть в журнале',
          action: { children: 'Ок', onPress: () => {} },
        }),
    },
    {
      label: 'Success',
      className: 'action-fill-green-500 hover:action-fill-green-600',
      onClick: () =>
        toast.success('Заказ сохранён', {
          comment: 'Можно продолжить оформление',
          action: { children: 'Ок', onPress: () => {} },
        }),
    },
    {
      label: 'Warning',
      className: 'action-fill-yellow-500 hover:action-fill-yellow-600',
      onClick: () =>
        toast.warning('Проверьте данные', {
          comment: 'Некоторые поля заполнены неверно',
          action: { children: 'Исправить', onPress: () => {} },
        }),
    },
    {
      label: 'Danger',
      className: 'action-fill-red-500 hover:action-fill-red-600',
      onClick: () =>
        toast.danger('Не удалось сохранить', {
          comment: 'Повторите попытку через минуту',
          action: { children: 'Повторить', onPress: () => {} },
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

function PageToastsMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
