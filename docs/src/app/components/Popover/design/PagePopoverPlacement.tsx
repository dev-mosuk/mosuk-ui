'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PagePopoverPlacementConstants } from '@/app/components/Popover/constants/PagePopoverPlacement.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Popover } from '@mosuk/ui/components/Popover';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PagePopoverPlacement() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='placement' className='scroll-mt-14'>Placement</Typography>

      <Demo>
        <PagePopoverPlacementPreview />
        <PagePopoverPlacementCode />
      </Demo>
    </Section>
  );
}

function PagePopoverPlacementPreview() {
  // 0. Данные
  const placements = PagePopoverPlacementConstants;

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
          side
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {placements.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Popover>
                  <Popover.Open as={Button} variant='secondary' size={8}>
                    Open
                  </Popover.Open>

                  <Popover.Overview side={item.side} sideOffset={8}>
                    <Popover.Overview.Popup
                      className={classNames(
                        'flex flex-col',
                        'w-36',
                        'gap-1',
                        'p-2',
                      )}
                    >
                      <span className={classNames('px-2 py-1', 'text-sm')}>
                        side={item.side}
                      </span>
                    </Popover.Overview.Popup>
                  </Popover.Overview>
                </Popover>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.side}
                </Typography>
              </div>
            </li>

            {index !== placements.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PagePopoverPlacementCode() {
  // 0. Данные
  const code = `
const sides = ['top', 'bottom', 'left', 'right'] as const;

export function Example() {
  return (
    <>
      {sides.map((side, index) => (
        <Popover key={index}>
          <Popover.Open as={Button} variant='secondary' size={8}>
            Open
          </Popover.Open>

          <Popover.Overview side={side} sideOffset={8}>
            <Popover.Overview.Popup
              className={classNames('flex flex-col', 'w-36', 'gap-1', 'p-2')}
            >
              <span className={classNames('px-2 py-1', 'text-sm')}>
                side={side}
              </span>
            </Popover.Overview.Popup>
          </Popover.Overview>
        </Popover>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
