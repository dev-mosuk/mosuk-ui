import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { X } from 'lucide-react';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';

export default function PageMultiSelectAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageMultiSelectAnatomyCode />
    </Section>
  );
}

function PageMultiSelectAnatomyCode() {
  // 0. Данные
  const code = `
<MultiSelect>
  <MultiSelect.Open>
    <MultiSelect.Input />
  </MultiSelect.Open>
  <MultiSelect.Chips>
    <MultiSelect.Chips.Chip>
      <X strokeWidth={2} />
    </MultiSelect.Chips.Chip>
  </MultiSelect.Chips>
  <MultiSelect.Overview>
    <MultiSelect.Overview.Popup>
      <ListBox>
        <ListBox.Item>
          <ListBox.Item.Indicator />
        </ListBox.Item>
      </ListBox>
    </MultiSelect.Overview.Popup>
  </MultiSelect.Overview>
</MultiSelect>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
