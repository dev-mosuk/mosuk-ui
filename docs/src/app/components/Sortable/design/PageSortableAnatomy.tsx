import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Sortable } from '@mosuk/ui/components/Sortable';

export default function PageSortableAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSortableAnatomyCode />
    </Section>
  );
}

function PageSortableAnatomyCode() {
  // 0. Данные
  const code = `
<Sortable value={items} getItemValue={(item) => item.id} onValueChange={setItems}>
  <Sortable.Item value="task-1">
    <Sortable.Item.Handle />
    …
  </Sortable.Item>
  <Sortable.Overlay>{({ value }) => …}</Sortable.Overlay>
</Sortable>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
