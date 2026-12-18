'use client';

import { Demo } from '@/shared/app/components/Demo';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorField } from '@mosuk/ui/components/ColorField';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

type PageColorFieldMainProps = {
  code: string;
};

export default function PageColorFieldMain(props: PageColorFieldMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ColorField
      </Typography>

      <Demo>
        <PageColorFieldMainPreview />
        <PageColorFieldMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageColorFieldMainPreview() {
  // 0. Состояние
  const [color, setColor] = useState<Color | null>(parseColor('#2563eb'));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ColorField
        value={color}
        onChange={setColor}
        isFullWidth
        aria-label='Цвет'
        className={classNames('w-72')}
      >
        <ColorField.Group variant='secondary' isFullWidth>
          <ColorField.Prefix>
            {color ? <ColorSwatch color={color} size='sm' /> : null}
          </ColorField.Prefix>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </Demo.Preview>
  );
}

function PageColorFieldMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}