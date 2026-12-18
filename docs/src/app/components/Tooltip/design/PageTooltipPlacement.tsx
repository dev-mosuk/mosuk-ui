'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTooltipPlacementConstants } from '@/app/components/Tooltip/constants/PageTooltipPlacement.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Tooltip } from '@mosuk/ui/components/Tooltip';
import { Fragment } from 'react/jsx-runtime';

export default function PageTooltipPlacement() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='placement' className='scroll-mt-14'>Placement</Typography>

      <Demo>
        <PageTooltipPlacementPreview />
        <PageTooltipPlacementCode />
      </Demo>
    </Section>
  );
}

function PageTooltipPlacementPreview() {
  // 0. Данные
  const placements = PageTooltipPlacementConstants;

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
                <Tooltip>
                  <Tooltip.Open as={Button} variant='secondary' size={8}>
                    Наведите
                  </Tooltip.Open>
                  <Tooltip.Content
                    side={item.side}
                    sideOffset={8}
                    className={classNames('px-2 py-1', 'text-sm')}
                  >
                    side={item.side}
                    <Tooltip.Content.Arrow />
                  </Tooltip.Content>
                </Tooltip>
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

function PageTooltipPlacementCode() {
  // 0. Данные
  const code = `
const sides = ['top', 'bottom', 'left', 'right'] as const;

export function Example() {
  return (
    <>
      {sides.map((side, index) => (
        <Tooltip key={index}>
          <Tooltip.Open as={Button} variant='secondary' size={8}>
            Наведите
          </Tooltip.Open>
          <Tooltip.Content
            side={side}
            sideOffset={8}
            className={classNames('px-2 py-1', 'text-sm')}
          >
            side={side}
            <Tooltip.Content.Arrow />
          </Tooltip.Content>
        </Tooltip>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
