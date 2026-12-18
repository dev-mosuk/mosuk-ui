'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Link } from '@mosuk/ui/components/Link';

type PageLinkMainProps = {
  code: string;
};

export default function PageLinkMain(props: PageLinkMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Link
      </Typography>

      <Demo>
        <PageLinkMainPreview />
        <PageLinkMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageLinkMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Link href='/components/link' className={classNames('inline-flex items-center', 'gap-1')}>
        Документация
        <Link.Icon />
      </Link>
    </Demo.Preview>
  );
}

function PageLinkMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
