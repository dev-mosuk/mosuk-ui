'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Link } from '@mosuk/ui/components/Link';

export default function PageLinkVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageLinkVariantPreview />
        <PageLinkVariantCode />
      </Demo>
    </Section>
  );
}

function PageLinkVariantPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['primary', 'secondary', 'tertiary', 'red', 'green', 'blue'] as const).map((item, index) => (
        <Link key={index} href='/components/link' variant={item}>
          {item}
        </Link>
      ))}
    </Demo.Preview>
  );
}

function PageLinkVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Link href='/components/link' variant='primary'>
      primary
    </Link>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
