'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

type PageProgressBarMainProps = {
  code: string;
};

export default function PageProgressBarMain(props: PageProgressBarMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>ProgressBar</Typography>

      <Demo>
        <PageProgressBarMainPreview />
        <PageProgressBarMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageProgressBarMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ProgressBar
        value={48}
        size={2}
        aria-label='Загрузка'
        className={classNames('w-64')}
      >
        <ProgressBar.Indicator />
      </ProgressBar>
    </Demo.Preview>
  );
}

function PageProgressBarMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
