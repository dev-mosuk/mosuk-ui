'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageResizableOrientationConstants } from '@/app/layout/Resizable/constants/PageResizableOrientation.constant';
import classNames from 'classnames';
import { Resizable } from '@mosuk/ui/layout/Resizable';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageResizableOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>
        Orientation
      </Typography>

      <Demo>
        <PageResizableOrientationPreview />
        <PageResizableOrientationCode />
      </Demo>
    </Section>
  );
}

function PageResizableOrientationPreview() {
  // 0. Данные
  const orientations = PageResizableOrientationConstants;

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
              <div className={classNames('w-full', 'h-40')}>
                <Resizable
                  orientation={item.orientation}
                  className={classNames('h-full', 'w-full', 'rounded-md', 'border')}
                >
                  <Resizable.Panel
                    defaultSize={50}
                    className={classNames(
                      'flex items-center justify-center',
                      'p-3',
                    )}
                  >
                    <Typography type='p3'>A</Typography>
                  </Resizable.Panel>
                  <Resizable.Handle />
                  <Resizable.Panel
                    className={classNames(
                      'flex items-center justify-center',
                      'p-3',
                    )}
                  >
                    <Typography type='p3'>B</Typography>
                  </Resizable.Panel>
                </Resizable>
              </div>

              <div className={classNames('w-100', 'pt-2')}>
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

function PageResizableOrientationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Resizable orientation='horizontal'>
        <Resizable.Panel defaultSize={50}>A</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel>B</Resizable.Panel>
      </Resizable>
      <Resizable orientation='vertical'>
        <Resizable.Panel defaultSize={50}>A</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel>B</Resizable.Panel>
      </Resizable>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
