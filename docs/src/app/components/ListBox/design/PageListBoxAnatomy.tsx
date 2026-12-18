import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ListBox } from '@mosuk/ui/components/ListBox';

export default function PageListBoxAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageListBoxAnatomyCode />
    </Section>
  );
}

function PageListBoxAnatomyCode() {
  // 0. Данные
  const code = `
<ListBox>
  <ListBox.Item>
    <ListBox.Item.Indicator />
  </ListBox.Item>
</ListBox>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
