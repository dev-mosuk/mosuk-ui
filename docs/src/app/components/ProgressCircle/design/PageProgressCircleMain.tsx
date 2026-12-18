'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

type PageProgressCircleMainProps = {
  code: string;
};

export default function PageProgressCircleMain(props: PageProgressCircleMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>ProgressCircle</Typography>

      <Demo>
        <PageProgressCircleMainPreview />
        <PageProgressCircleMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageProgressCircleMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ProgressCircle value={64} size={12} aria-label='Загрузка'>
        <ProgressCircle.Indicator />
      </ProgressCircle>
    </Demo.Preview>
  );
}

function PageProgressCircleMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
