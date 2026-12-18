'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSortableA11y() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col', 'gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Доступность
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {"Ручка с aria-label; keyboard sensors через DndContext props."}
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {`Полный чеклист — overview.md § Accessibility.`}
      </Typography>
    </Section>
  );
}
