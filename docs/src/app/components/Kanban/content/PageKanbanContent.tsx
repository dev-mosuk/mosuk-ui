'use client';

import { PageKanbanTocConstants } from '@/app/components/Kanban/constants/PageKanbanToc.constant';
import PageKanbanAnatomy from '@/app/components/Kanban/design/PageKanbanAnatomy';
import PageKanbanA11y from '@/app/components/Kanban/design/PageKanbanA11y';
import PageKanbanApi from '@/app/components/Kanban/design/PageKanbanApi';
import PageKanbanStyling from '@/app/components/Kanban/design/PageKanbanStyling';
import PageKanbanArticle from '@/app/components/Kanban/design/PageKanbanArticle';
import PageKanbanColumn from '@/app/components/Kanban/design/PageKanbanColumn';
import PageKanbanEmpty from '@/app/components/Kanban/design/PageKanbanEmpty';
import PageKanbanHandle from '@/app/components/Kanban/design/PageKanbanHandle';
import PageKanbanMain from '@/app/components/Kanban/design/PageKanbanMain';
import PageKanbanOverlay from '@/app/components/Kanban/design/PageKanbanOverlay';
import { Content } from '@/shared/app/components/Content';

type PageKanbanContentProps = {
  mainDemoCode: string;
};

export default function PageKanbanContent(props: PageKanbanContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageKanbanTocConstants}>
      <PageKanbanArticle />
      <PageKanbanMain code={props.mainDemoCode} />
      <PageKanbanAnatomy />
      <PageKanbanColumn />
      <PageKanbanHandle />
      <PageKanbanEmpty />
      <PageKanbanOverlay />
      <PageKanbanStyling />
      <PageKanbanA11y />
      <PageKanbanApi />
    </Content>
  );
}
