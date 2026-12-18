'use client';

import PageQuickStartStep3NextCode from '@/app/overview/quick-start/design/PageQuickStartStep3NextCode';
import { Article } from '@/shared/app/components/Article';
import { Section } from '@mosuk/ui/components/Section';
import { Segment } from '@mosuk/ui/components/Segment';
import { Typography } from '@mosuk/ui/components/Typography';
import { useState } from 'react';

export default function PageQuickStartStep3() {
  // 0. Состояние
  const [value, setValue] = useState('next');

  // 1. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='step-3' className='scroll-mt-14'>Переопределите цвета</Typography>

        <Typography variant='tertiary' type='p2'>
          Чтобы изменить стандартную цветовую палитру primary в @mosuk/ui, вы
          можете переопределить соответствующие CSS-переменные в вашем
          глобальном файле стилей. Для этого необходимо объявить переменные
          внутри блока :root после импорта базовых стилей пакета.
        </Typography>
      </Article>

      <Segment value={value} onChange={setValue} size={7} variant='secondary'>
        <Segment.Button value='next'>Next.js</Segment.Button>
        <Segment.Indicator />
      </Segment>

      {value === 'next' && <PageQuickStartStep3NextCode />}
    </Section>
  );
}
