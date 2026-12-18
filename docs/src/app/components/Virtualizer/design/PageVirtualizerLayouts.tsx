'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import {
  GridLayout,
  ListLayout,
  TableLayout,
  Virtualizer,
} from '@mosuk/ui/components/Virtualizer';

export default function PageVirtualizerLayouts() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='layouts' className='scroll-mt-14'>
        Layouts
      </Typography>

      <Demo>
        <PageVirtualizerLayoutsPreview />
        <PageVirtualizerLayoutsCode />
      </Demo>
    </Section>
  );
}

function PageVirtualizerLayoutsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-2')}>
      <Typography type='p2'>ListLayout</Typography>
      <Typography variant='tertiary' type='p3'>
        вертикальный список
      </Typography>
      <Typography type='p2'>GridLayout</Typography>
      <Typography variant='tertiary' type='p3'>
        сетка ячеек
      </Typography>
      <Typography type='p2'>TableLayout</Typography>
      <Typography variant='tertiary' type='p3'>
        таблица с заголовком и строками
      </Typography>
    </Demo.Preview>
  );
}

function PageVirtualizerLayoutsCode() {
  // 0. Данные
  const code = `
<Virtualizer layout={ListLayout} layoutOptions={{ rowHeight: 40 }} />
<Virtualizer layout={GridLayout} layoutOptions={{ minItemSize: 120 }} />
<Virtualizer layout={TableLayout} layoutOptions={{ rowHeight: 44, headingHeight: 40 }} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
