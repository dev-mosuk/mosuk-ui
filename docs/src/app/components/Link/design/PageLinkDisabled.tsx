'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Link } from '@mosuk/ui/components/Link';

export default function PageLinkDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageLinkDisabledPreview />
        <PageLinkDisabledCode />
      </Demo>
    </Section>
  );
}

function PageLinkDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Link href='/components/link' isDisabled>
        isDisabled
      </Link>
    </Demo.Preview>
  );
}

function PageLinkDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Link href='/components/link' isDisabled>
      isDisabled
    </Link>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
