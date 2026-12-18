import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import {
  GridLayout,
  ListLayout,
  TableLayout,
  Virtualizer,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';

export default function PageVirtualizerAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageVirtualizerAnatomyCode />
    </Section>
  );
}

function PageVirtualizerAnatomyCode() {
  // 0. Данные
  const code = `
<Virtualizer layout={TableLayout} layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}>
  {/* коллекция React Aria */}
</Virtualizer>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
