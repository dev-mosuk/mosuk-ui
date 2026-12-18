'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import {
  TableLayout,
  Virtualizer,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';

export default function PageVirtualizerTable() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='table' className='scroll-mt-14'>
        Table
      </Typography>

      <Demo>
        <PageVirtualizerTablePreview />
        <PageVirtualizerTableCode />
      </Demo>
    </Section>
  );
}

function PageVirtualizerTablePreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-2')}>
      <Typography type='p2'>
        headingHeight: 40, rowHeight: 44
      </Typography>
      <Typography variant='tertiary' type='p3'>
        VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS подогнаны под padding Table.
        Полный пример - /components/table#virtualization.
      </Typography>
    </Demo.Preview>
  );
}

function PageVirtualizerTableCode() {
  // 0. Данные
  const code = `
<Virtualizer
  layout={TableLayout}
  layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}
>
  <Table data-virtualized>{/* … */}</Table>
</Virtualizer>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
