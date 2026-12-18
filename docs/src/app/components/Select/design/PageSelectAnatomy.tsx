import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function PageSelectAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSelectAnatomyCode />
    </Section>
  );
}

function PageSelectAnatomyCode() {
  // 0. Данные
  const code = `
<Select>
  <Select.Open>
    <Select.Input />
  </Select.Open>
  <Select.Overview>
    <Select.Overview.Popup>
      <ListBox>
        <ListBox.Item />
      </ListBox>
    </Select.Overview.Popup>
  </Select.Overview>
</Select>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
