'use client';

import { PageContextMenuTocConstants } from '@/app/components/ContextMenu/constants/PageContextMenuToc.constant';
import PageContextMenuAnatomy from '@/app/components/ContextMenu/design/PageContextMenuAnatomy';
import PageContextMenuAccessibility from '@/app/components/ContextMenu/design/PageContextMenuAccessibility';
import PageContextMenuStyling from '@/app/components/ContextMenu/design/PageContextMenuStyling';
import PageContextMenuApi from '@/app/components/ContextMenu/design/PageContextMenuApi';
import PageContextMenuArticle from '@/app/components/ContextMenu/design/PageContextMenuArticle';
import PageContextMenuControlled from '@/app/components/ContextMenu/design/PageContextMenuControlled';
import PageContextMenuDisabled from '@/app/components/ContextMenu/design/PageContextMenuDisabled';
import PageContextMenuMain from '@/app/components/ContextMenu/design/PageContextMenuMain';
import PageContextMenuSeparator from '@/app/components/ContextMenu/design/PageContextMenuSeparator';
import PageContextMenuVariant from '@/app/components/ContextMenu/design/PageContextMenuVariant';
import { Content } from '@/shared/app/components/Content';

type PageContextMenuContentProps = {
  mainDemoCode: string;
};

export default function PageContextMenuContent(props: PageContextMenuContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageContextMenuTocConstants}>
      <PageContextMenuArticle />
      <PageContextMenuMain code={props.mainDemoCode} />
      <PageContextMenuAnatomy />
      <PageContextMenuVariant />
      <PageContextMenuSeparator />
      <PageContextMenuControlled />
      <PageContextMenuDisabled />
      <PageContextMenuStyling />
      <PageContextMenuAccessibility />
      <PageContextMenuApi />
    </Content>
  );
}
