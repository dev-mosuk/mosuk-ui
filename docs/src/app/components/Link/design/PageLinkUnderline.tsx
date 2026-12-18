'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Link } from '@mosuk/ui/components/Link';

export default function PageLinkUnderline() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='underline' className='scroll-mt-14'>
        Underline
      </Typography>

      <Demo>
        <PageLinkUnderlinePreview />
        <PageLinkUnderlineCode />
      </Demo>
    </Section>
  );
}

function PageLinkUnderlinePreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['none', 'hover', 'always'] as const).map((item, index) => (
        <Link key={index} href='/components/link' underline={item}>
          {item}
        </Link>
      ))}
    </Demo.Preview>
  );
}

function PageLinkUnderlineCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Link href='/components/link' underline='always'>
      always
    </Link>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
