'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTabsShadowConstants } from '@/app/components/Tabs/constants/PageTabsShadow.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Tabs } from '@mosuk/ui/components/Tabs';
import { Fragment } from 'react/jsx-runtime';

export default function PageTabsShadow() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='shadow' className='scroll-mt-14'>
        Shadow
      </Typography>

      <Demo>
        <PageTabsShadowPreview />
        <PageTabsShadowCode />
      </Demo>
    </Section>
  );
}

function PageTabsShadowPreview() {
  // 0. Данные
  const shadows = PageTabsShadowConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          isShadow
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {shadows.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full max-w-sm')}>
                <Tabs defaultValue='a'>
                  <Tabs.Header>
                    <Tabs.Header.Indicator />
                    <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
                    <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
                    <Tabs.Header.Item value='c'>C</Tabs.Header.Item>
                  </Tabs.Header>

                  <Tabs.Content isShadow={item.isShadow}>
                    <Tabs.Content.Item value='a'>
                      <Typography variant='tertiary' type='p3'>
                        Длинный текст панели, чтобы увидеть fade по краям при
                        isShadow.
                      </Typography>
                    </Tabs.Content.Item>
                    <Tabs.Content.Item value='b'>
                      <Typography variant='tertiary' type='p3'>
                        Панель B
                      </Typography>
                    </Tabs.Content.Item>
                    <Tabs.Content.Item value='c'>
                      <Typography variant='tertiary' type='p3'>
                        Панель C
                      </Typography>
                    </Tabs.Content.Item>
                  </Tabs.Content>
                </Tabs>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {String(item.isShadow)}
                </Typography>
              </div>
            </li>

            {index !== shadows.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTabsShadowCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Tabs defaultValue='a'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
        <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
      </Tabs.Header>

      <Tabs.Content isShadow>
        <Tabs.Content.Item value='a'>
          <Typography variant='tertiary' type='p3'>
            Панель с fade по краям
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='b'>
          <Typography variant='tertiary' type='p3'>
            Панель B
          </Typography>
        </Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
