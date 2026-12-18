'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Tooltip } from '@mosuk/ui/components/Tooltip';

type PageTooltipMainProps = {
  code: string;
};

export default function PageTooltipMain(props: PageTooltipMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Tooltip</Typography>

      <Demo>
        <PageTooltipMainPreview />
        <PageTooltipMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTooltipMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Tooltip>
        <Tooltip.Open as={Button} variant='secondary' size={8}>
          Наведите
        </Tooltip.Open>
        <Tooltip.Content className={classNames('px-2 py-1', 'text-sm')}>
          Короткая подсказка
        </Tooltip.Content>
      </Tooltip>
    </Demo.Preview>
  );
}

function PageTooltipMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
