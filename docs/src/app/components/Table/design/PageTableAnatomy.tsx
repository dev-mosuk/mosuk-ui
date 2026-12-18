import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageTableAnatomyCode />
    </Section>
  );
}

function PageTableAnatomyCode() {
  // 0. Данные
  const code = `
<Table variant='primary'>
  <Table.Scroll isResizable>
    <Table.Content aria-label='…' selectionMode='multiple'>
      <Table.Header isSticky>
        <Table.Header.Column sticky={Table.ENUMS.StickyEdge.Start}>
          <Table.Header.Column.Sortable />
          <Table.Header.Column.Resizer />
        </Table.Header.Column>
      </Table.Header>
      <Table.Body>
        <Table.Body.Row>
          <Table.Body.Row.Cell sticky={Table.ENUMS.StickyEdge.Start} />
          <Table.Body.Row.Collection />
        </Table.Body.Row>
        <Table.Body.LoadMore>
          <Table.Body.LoadMore.Content />
        </Table.Body.LoadMore>
      </Table.Body>
      <Table.Content.Foot>
        <Table.Content.Foot.Column />
      </Table.Content.Foot>
    </Table.Content>
  </Table.Scroll>
  <Table.Footer>{/* pagination / summary */}</Table.Footer>
</Table>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
