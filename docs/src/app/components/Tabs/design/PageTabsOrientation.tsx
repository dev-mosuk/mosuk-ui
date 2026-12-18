'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTabsOrientationConstants } from '@/app/components/Tabs/constants/PageTabsOrientation.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Tabs } from '@mosuk/ui/components/Tabs';
import { Fragment } from 'react/jsx-runtime';

export default function PageTabsOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>
        Orientation
      </Typography>

      <Demo>
        <PageTabsOrientationPreview />
        <PageTabsOrientationCode />
      </Demo>
    </Section>
  );
}

function PageTabsOrientationPreview() {
  // 0. Данные
  const orientations = PageTabsOrientationConstants;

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
          orientation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {orientations.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Tabs
                  defaultValue='a'
                  orientation={item.orientation}
                  className={classNames(
                    item.orientation === 'vertical' ? 'h-40' : 'w-full max-w-sm',
                  )}
                >
                  <Tabs.Header>
                    <Tabs.Header.Indicator />
                    <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
                    <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
                    <Tabs.Header.Item value='c'>C</Tabs.Header.Item>
                  </Tabs.Header>

                  <Tabs.Content>
                    <Tabs.Content.Item value='a'>
                      <Typography variant='tertiary' type='p3'>
                        Панель A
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
                  {item.orientation}
                </Typography>
              </div>
            </li>

            {index !== orientations.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTabsOrientationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Tabs
        defaultValue='a'
        orientation={Tabs.ENUMS.Orientation.Horizontal}
      >
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
          <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
        </Tabs.Header>
        <Tabs.Content>
          <Tabs.Content.Item value='a'>
            <Typography variant='tertiary' type='p3'>Панель A</Typography>
          </Tabs.Content.Item>
          <Tabs.Content.Item value='b'>
            <Typography variant='tertiary' type='p3'>Панель B</Typography>
          </Tabs.Content.Item>
        </Tabs.Content>
      </Tabs>

      <Tabs
        defaultValue='a'
        orientation={Tabs.ENUMS.Orientation.Vertical}
      >
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
          <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
        </Tabs.Header>
        <Tabs.Content>
          <Tabs.Content.Item value='a'>
            <Typography variant='tertiary' type='p3'>Панель A</Typography>
          </Tabs.Content.Item>
          <Tabs.Content.Item value='b'>
            <Typography variant='tertiary' type='p3'>Панель B</Typography>
          </Tabs.Content.Item>
        </Tabs.Content>
      </Tabs>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
