'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Badge } from '@mosuk/ui/components/Badge';

export default function PageBadgePlacement() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='placement' className='scroll-mt-14'>
        Placement
      </Typography>

      <Demo>
        <PageBadgePlacementPreview />
        <PageBadgePlacementCode />
      </Demo>
    </Section>
  );
}

function PageBadgePlacementPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const).map((item, index) => (
        <Badge
          key={index}
          className={classNames('px-3', 'py-2', 'rounded-lg', 'bg-gray-100')}
        >
          {item}
          <Badge.Dot placement={item} />
        </Badge>
      ))}
    </Demo.Preview>
  );
}

function PageBadgePlacementCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Badge>
      top-right
      <Badge.Dot placement='top-right' />
    </Badge>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
