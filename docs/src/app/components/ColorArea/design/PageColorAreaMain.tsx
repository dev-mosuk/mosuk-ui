'use client';

import { Demo } from '@/shared/app/components/Demo';
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';

type PageColorAreaMainProps = {
  code: string;
};

export default function PageColorAreaMain(props: PageColorAreaMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ColorArea
      </Typography>

      <Demo>
        <PageColorAreaMainPreview />
        <PageColorAreaMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageColorAreaMainPreview() {
  // 0. Состояние
  const [color, setColor] = useState(parseColor('hsl(220, 85%, 55%)'));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ColorPicker value={color} onChange={setColor}>
        <ColorArea className={classNames('h-40 w-64')}>
          <ColorArea.Thumb />
        </ColorArea>
      </ColorPicker>
    </Demo.Preview>
  );
}

function PageColorAreaMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}