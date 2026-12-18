'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function PageTabsOverflow() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='overflow' className='scroll-mt-14'>
        Overflow
      </Typography>

      <Demo>
        <PageTabsOverflowPreview />
        <PageTabsOverflowCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { value: 'overview', label: 'Обзор' },
  { value: 'analytics', label: 'Аналитика' },
  { value: 'reports', label: 'Отчёты' },
  { value: 'settings', label: 'Настройки' },
  { value: 'team', label: 'Команда' },
  { value: 'billing', label: 'Оплата' },
  { value: 'security', label: 'Безопасность' },
  { value: 'integrations', label: 'Интеграции' },
] as const;

function PageTabsOverflowPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Tabs
        defaultValue='overview'
        className={classNames('w-full max-w-xs')}
      >
        <Tabs.Header>
          <Tabs.Header.Indicator />
          {ITEMS.map((item, index) => (
            <Tabs.Header.Item key={index} value={item.value}>
              {item.label}
            </Tabs.Header.Item>
          ))}
        </Tabs.Header>

        <Tabs.Content>
          {ITEMS.map((item, index) => (
            <Tabs.Content.Item key={index} value={item.value}>
              <Typography variant='tertiary' type='p3'>
                Панель: {item.label}
              </Typography>
            </Tabs.Content.Item>
          ))}
        </Tabs.Content>
      </Tabs>
    </Demo.Preview>
  );
}

function PageTabsOverflowCode() {
  // 0. Данные
  const code = `
const ITEMS = [
  { value: 'overview', label: 'Обзор' },
  { value: 'analytics', label: 'Аналитика' },
  { value: 'reports', label: 'Отчёты' },
  { value: 'settings', label: 'Настройки' },
  { value: 'team', label: 'Команда' },
  { value: 'billing', label: 'Оплата' },
];

export function Example() {
  return (
    <Tabs defaultValue='overview' className='w-72'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        {ITEMS.map((item, index) => (
          <Tabs.Header.Item key={index} value={item.value}>
            {item.label}
          </Tabs.Header.Item>
        ))}
      </Tabs.Header>

      <Tabs.Content>
        {ITEMS.map((item, index) => (
          <Tabs.Content.Item key={index} value={item.value}>
            <Typography variant='tertiary' type='p3'>
              Панель: {item.label}
            </Typography>
          </Tabs.Content.Item>
        ))}
      </Tabs.Content>
    </Tabs>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
