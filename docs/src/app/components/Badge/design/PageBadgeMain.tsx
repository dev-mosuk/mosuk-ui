'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Badge } from '@mosuk/ui/components/Badge';

type PageBadgeMainProps = {
  code: string;
};

export default function PageBadgeMain(props: PageBadgeMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Badge
      </Typography>

      <Demo>
        <PageBadgeMainPreview />
        <PageBadgeMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageBadgeMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Badge className={classNames('px-3', 'py-2', 'rounded-lg', 'bg-gray-100')}>
        Inbox
        <Badge.Dot />
      </Badge>
    </Demo.Preview>
  );
}

function PageBadgeMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
