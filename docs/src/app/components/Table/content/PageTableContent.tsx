'use client';

import { PageTableTocConstants } from '@/app/components/Table/constants/PageTableToc.constant';
import PageTableAnatomy from '@/app/components/Table/design/PageTableAnatomy';
import PageTableA11y from '@/app/components/Table/design/PageTableA11y';
import PageTableApi from '@/app/components/Table/design/PageTableApi';
import PageTableStyling from '@/app/components/Table/design/PageTableStyling';
import PageTableArticle from '@/app/components/Table/design/PageTableArticle';
import PageTableCollection from '@/app/components/Table/design/PageTableCollection';
import PageTableEmpty from '@/app/components/Table/design/PageTableEmpty';
import PageTableFooter from '@/app/components/Table/design/PageTableFooter';
import PageTableLoadMore from '@/app/components/Table/design/PageTableLoadMore';
import PageTableMain from '@/app/components/Table/design/PageTableMain';
import PageTableResizable from '@/app/components/Table/design/PageTableResizable';
import PageTableSelection from '@/app/components/Table/design/PageTableSelection';
import PageTableSortable from '@/app/components/Table/design/PageTableSortable';
import PageTableSticky from '@/app/components/Table/design/PageTableSticky';
import PageTableVariant from '@/app/components/Table/design/PageTableVariant';
import PageTableVirtualization from '@/app/components/Table/design/PageTableVirtualization';
import { Content } from '@/shared/app/components/Content';

type PageTableContentProps = {
  mainDemoCode: string;
};

export default function PageTableContent(props: PageTableContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageTableTocConstants}>
      <PageTableArticle />
      <PageTableMain code={props.mainDemoCode} />
      <PageTableAnatomy />
      <PageTableVariant />
      <PageTableSortable />
      <PageTableSelection />
      <PageTableResizable />
      <PageTableSticky />
      <PageTableCollection />
      <PageTableLoadMore />
      <PageTableVirtualization />
      <PageTableFooter />
      <PageTableEmpty />
      <PageTableStyling />
      <PageTableA11y />
      <PageTableApi />
    </Content>
  );
}
