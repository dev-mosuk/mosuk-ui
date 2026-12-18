'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Badge } from '@mosuk/ui/components/Badge';

export default function PageBadgeVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageBadgeVariantPreview />
        <PageBadgeVariantCode />
      </Demo>
    </Section>
  );
}

function PageBadgeVariantPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['primary', 'secondary', 'outline', 'ghost'] as const).map((item, index) => (
        <Badge
          key={index}
          className={classNames('px-3', 'py-2', 'rounded-lg', 'bg-gray-100')}
        >
          {item}
          <Badge.Dot variant={item} />
        </Badge>
      ))}
    </Demo.Preview>
  );
}

function PageBadgeVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Badge>
      primary
      <Badge.Dot variant='primary' />
    </Badge>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
