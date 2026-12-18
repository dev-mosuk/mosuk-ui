'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';

type PageStorageCookieMainProps = {
  code: string;
};

export default function PageStorageCookieMain(props: PageStorageCookieMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>useStorageCookie</Typography>

      <Demo>
        <PageStorageCookieMainPreview />
        <PageStorageCookieMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageStorageCookieMainPreview() {
  // 0. Хук
  const storage = useStorageCookie<{ city: string }>('docs-cookie-city');

  // 1. Обработчики
  const onSave = () => {
    storage.create({ city: 'Москва' }, { expires: 7 });
  };

  const onClear = () => {
    storage.delete();
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center',
        'gap-4',
        'h-48',
      )}
    >
      <span className={classNames('text-sm', 'text-gray-600')}>
        {storage.value?.city ?? 'пусто'}
      </span>

      <div className={classNames('flex', 'gap-2')}>
        <Button
          onClick={onSave}
          className={classNames(
            'button-8',
            'action-fill-primary-500',
            'text-white',
          )}
        >
          Записать
        </Button>

        <Button
          onClick={onClear}
          className={classNames('button-8', 'action-outline-gray-300')}
        >
          Удалить
        </Button>
      </div>
    </Demo.Preview>
  );
}

function PageStorageCookieMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
