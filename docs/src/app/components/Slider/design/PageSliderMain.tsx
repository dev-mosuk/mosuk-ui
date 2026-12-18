'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

type PageSliderMainProps = {
  code: string;
};

export default function PageSliderMain(props: PageSliderMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Slider</Typography>

      <Demo>
        <PageSliderMainPreview />
        <PageSliderMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSliderMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Slider defaultValue={40} className={classNames('w-64')}>
        <Slider.Value />
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
    </Demo.Preview>
  );
}

function PageSliderMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
