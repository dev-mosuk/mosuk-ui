'use client';

import { Demo } from '@/shared/app/components/Demo';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

type PageColorSwatchMainProps = {
  code: string;
};

export default function PageColorSwatchMain(props: PageColorSwatchMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ColorSwatch
      </Typography>

      <Demo>
        <PageColorSwatchMainPreview />
        <PageColorSwatchMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageColorSwatchMainPreview() {
  // 0. Данные
  const swatches = [
    parseColor('#ef4444'),
    parseColor('hsla(200, 70%, 50%, 0.6)'),
    parseColor('#22c55e'),
  ];

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-3', 'h-48')}
    >
      {swatches.map((color, index) => (
        <ColorSwatch key={index} color={color} size='lg' shape='circle' />
      ))}
    </Demo.Preview>
  );
}

function PageColorSwatchMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}