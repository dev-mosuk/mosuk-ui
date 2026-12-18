'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';

type PageCalendarMainProps = {
  code: string;
};

export default function PageCalendarMain(props: PageCalendarMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='calendar' className='scroll-mt-14'>
        Calendar
      </Typography>

      <Demo>
        <PageCalendarMainPreview />
        <PageCalendarMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageCalendarMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80')}
    >
      <PageCalendarShell />
    </Demo.Preview>
  );
}

function PageCalendarMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
