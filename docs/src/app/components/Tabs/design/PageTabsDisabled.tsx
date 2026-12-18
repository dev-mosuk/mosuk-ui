'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function PageTabsDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageTabsDisabledPreview />
        <PageTabsDisabledCode />
      </Demo>
    </Section>
  );
}

function PageTabsDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Tabs defaultValue='a' className={classNames('w-full max-w-md')}>
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='a'>Активна</Tabs.Header.Item>
          <Tabs.Header.Item value='b' isDisabled>
            Отключена
          </Tabs.Header.Item>
          <Tabs.Header.Item value='c'>Ещё</Tabs.Header.Item>
        </Tabs.Header>

        <Tabs.Content>
          <Tabs.Content.Item value='a'>
            <Typography variant='tertiary' type='p3'>
              Можно выбрать эту вкладку.
            </Typography>
          </Tabs.Content.Item>
          <Tabs.Content.Item value='b'>
            <Typography variant='tertiary' type='p3'>
              Эта панель недоступна через Header.Item.
            </Typography>
          </Tabs.Content.Item>
          <Tabs.Content.Item value='c'>
            <Typography variant='tertiary' type='p3'>
              Третья вкладка.
            </Typography>
          </Tabs.Content.Item>
        </Tabs.Content>
      </Tabs>
    </Demo.Preview>
  );
}

function PageTabsDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Tabs defaultValue='a'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='a'>Активна</Tabs.Header.Item>
        <Tabs.Header.Item value='b' isDisabled>
          Отключена
        </Tabs.Header.Item>
        <Tabs.Header.Item value='c'>Ещё</Tabs.Header.Item>
      </Tabs.Header>

      <Tabs.Content>
        <Tabs.Content.Item value='a'>
          <Typography variant='tertiary' type='p3'>
            Можно выбрать эту вкладку.
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='b'>
          <Typography variant='tertiary' type='p3'>
            Эта панель недоступна через Header.Item.
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='c'>
          <Typography variant='tertiary' type='p3'>
            Третья вкладка.
          </Typography>
        </Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
