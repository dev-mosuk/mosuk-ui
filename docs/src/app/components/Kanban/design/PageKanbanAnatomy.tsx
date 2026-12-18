import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Kanban, useKanban } from '@mosuk/ui/components/Kanban';

export default function PageKanbanAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageKanbanAnatomyCode />
    </Section>
  );
}

function PageKanbanAnatomyCode() {
  // 0. Данные
  const code = `
const kanban = useKanban({ … });

<Kanban kanban={kanban} hasPlaceholder>
  <Kanban.Column>
    <Kanban.Column.Header>
      Заголовок
      <Kanban.Column.Header.Count>0</Kanban.Column.Header.Count>
      <Kanban.Column.Header.Actions>…</Kanban.Column.Header.Actions>
    </Kanban.Column.Header>
    <Kanban.Column.Body>
      <Kanban.CardList columnId="todo" items={itemIds}>
        <Kanban.DropIndicator isActive={…} />
        <Kanban.Card value="task-1">
          <Kanban.Card.Handle />
          …
        </Kanban.Card>
        <Kanban.Empty>Нет карточек</Kanban.Empty>
      </Kanban.CardList>
    </Kanban.Column.Body>
  </Kanban.Column>
  <Kanban.Overlay>{({ value }) => …}</Kanban.Overlay>
</Kanban>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
