'use client';

import { PageSortableTocConstants } from '@/app/components/Sortable/constants/PageSortableToc.constant';
import PageSortableAnatomy from '@/app/components/Sortable/design/PageSortableAnatomy';
import PageSortableA11y from '@/app/components/Sortable/design/PageSortableA11y';
import PageSortableApi from '@/app/components/Sortable/design/PageSortableApi';
import PageSortableStyling from '@/app/components/Sortable/design/PageSortableStyling';
import PageSortableArticle from '@/app/components/Sortable/design/PageSortableArticle';
import PageSortableHandle from '@/app/components/Sortable/design/PageSortableHandle';
import PageSortableMain from '@/app/components/Sortable/design/PageSortableMain';
import PageSortableOverlay from '@/app/components/Sortable/design/PageSortableOverlay';
import PageSortableStrategy from '@/app/components/Sortable/design/PageSortableStrategy';
import { Content } from '@/shared/app/components/Content';

type PageSortableContentProps = {
  mainDemoCode: string;
};

export default function PageSortableContent(props: PageSortableContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageSortableTocConstants}>
      <PageSortableArticle />
      <PageSortableMain code={props.mainDemoCode} />
      <PageSortableAnatomy />
      <PageSortableStrategy />
      <PageSortableHandle />
      <PageSortableOverlay />
      <PageSortableStyling />
      <PageSortableA11y />
      <PageSortableApi />
    </Content>
  );
}
