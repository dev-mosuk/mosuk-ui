'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Tabs } from '@mosuk/ui/components/Tabs';

type PageTabsMainProps = {
  code: string;
};

export default function PageTabsMain(props: PageTabsMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Tabs
      </Typography>

      <Demo>
        <PageTabsMainPreview />
        <PageTabsMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTabsMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Tabs defaultValue='overview' className={classNames('w-full max-w-md')}>
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='overview'>Обзор</Tabs.Header.Item>
          <Tabs.Header.Item value='api'>API</Tabs.Header.Item>
          <Tabs.Header.Item value='settings'>Настройки</Tabs.Header.Item>
        </Tabs.Header>

        <Tabs.Content isShadow>
          <Tabs.Content.Item value='overview'>
            <Typography variant='tertiary' type='p3'>
              Краткое описание компонента.
            </Typography>
          </Tabs.Content.Item>
          <Tabs.Content.Item value='api'>
            <Typography variant='tertiary' type='p3'>
              Таблица пропсов и слотов.
            </Typography>
          </Tabs.Content.Item>
          <Tabs.Content.Item value='settings'>
            <Typography variant='tertiary' type='p3'>
              Параметры отображения.
            </Typography>
          </Tabs.Content.Item>
        </Tabs.Content>
      </Tabs>
    </Demo.Preview>
  );
}

function PageTabsMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
