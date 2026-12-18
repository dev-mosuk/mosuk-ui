'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageDrawerDirectionConstants } from '@/app/components/Drawer/constants/PageDrawerDirection.constant';
import classNames from 'classnames';
import { Drawer } from '@mosuk/ui/components/Drawer';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageDrawerDirection() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='direction' className='scroll-mt-14'>Placement</Typography>

      <Demo>
        <PageDrawerDirectionPreview />
        <PageDrawerDirectionCode />
      </Demo>
    </Section>
  );
}

function PageDrawerDirectionPreview() {
  // 0. Данные
  const directions = PageDrawerDirectionConstants;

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
          direction
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {directions.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Drawer direction={item.direction}>
                  <Drawer.Open
                    className={classNames(
                      'button-8',
                      'px-3',
                      'border border-gray-200',
                      'cursor-pointer',
                      'duration-200',
                      'hover:action-fill-gray-100',
                    )}
                  >
                    Open
                  </Drawer.Open>

                  <Drawer.Viewport>
                    <Drawer.Viewport.Backdrop />
                    <Drawer.Viewport.Popup>
                      <Drawer.Viewport.Popup.Handle />
                      <Drawer.Viewport.Popup.Header>
                        <span className={classNames('text-sm', 'font-medium')}>
                          direction={item.direction}
                        </span>
                      </Drawer.Viewport.Popup.Header>
                      <Drawer.Viewport.Popup.Body>
                        <span
                          className={classNames('text-sm', 'text-gray-500')}
                        >
                          Панель с края {item.direction}.
                        </span>
                      </Drawer.Viewport.Popup.Body>
                      <Drawer.Viewport.Popup.Footer>
                        <Drawer.Close
                          className={classNames(
                            'button-8',
                            'px-3',
                            'action-fill-gray-100',
                            'cursor-pointer',
                          )}
                        >
                          Закрыть
                        </Drawer.Close>
                      </Drawer.Viewport.Popup.Footer>
                    </Drawer.Viewport.Popup>
                  </Drawer.Viewport>
                </Drawer>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.direction}
                </Typography>
              </div>
            </li>

            {index !== directions.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageDrawerDirectionCode() {
  // 0. Данные
  const code = `
const directions = ['top', 'bottom', 'left', 'right', 'center'] as const;

export function Example() {
  return (
    <>
      {directions.map((direction, index) => (
        <Drawer key={index} direction={direction}>
          <Drawer.Open
            className={classNames(
              'button-8',
              'px-3',
              'border border-gray-200',
              'cursor-pointer',
            )}
          >
            Open
          </Drawer.Open>

          <Drawer.Viewport>
            <Drawer.Viewport.Backdrop />
            <Drawer.Viewport.Popup>
              <Drawer.Viewport.Popup.Handle />
              <Drawer.Viewport.Popup.Header>
                <span className={classNames('text-sm', 'font-medium')}>
                  direction={direction}
                </span>
              </Drawer.Viewport.Popup.Header>
              <Drawer.Viewport.Popup.Body>
                <span className={classNames('text-sm', 'text-gray-500')}>
                  Панель с края {direction}.
                </span>
              </Drawer.Viewport.Popup.Body>
              <Drawer.Viewport.Popup.Footer>
                <Drawer.Close
                  className={classNames(
                    'button-8',
                    'px-3',
                    'action-fill-gray-100',
                    'cursor-pointer',
                  )}
                >
                  Закрыть
                </Drawer.Close>
              </Drawer.Viewport.Popup.Footer>
            </Drawer.Viewport.Popup>
          </Drawer.Viewport>
        </Drawer>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
