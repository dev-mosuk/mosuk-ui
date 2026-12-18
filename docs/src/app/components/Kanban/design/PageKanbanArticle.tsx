'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageKanbanArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Kanban'>
      <Typography variant='tertiary' type='p3'>
        {`Kanban - доска с колонками и drag-and-drop на dnd-kit. Состояние колонок и карточек задаётся через useKanban: value, getColumnId и setColumnId.
Корневой Kanban оборачивает DndContext; Kanban.CardList и Kanban.Card отвечают за sortable внутри колонки, Kanban.DropIndicator подсказывает позицию вставки.
Kanban.Column собирает шапку и тело колонки, Kanban.Overlay рисует превью перетаскиваемой карточки.`}
      </Typography>
    </PageArticle>
  );
}
