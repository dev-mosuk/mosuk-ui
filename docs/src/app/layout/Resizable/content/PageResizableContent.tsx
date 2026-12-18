'use client';

import { PageResizableTocConstants } from '@/app/layout/Resizable/constants/PageResizableToc.constant';
import PageResizableAnatomy from '@/app/layout/Resizable/design/PageResizableAnatomy';
import PageResizableAccessibility from '@/app/layout/Resizable/design/PageResizableAccessibility';
import PageResizableStyling from '@/app/layout/Resizable/design/PageResizableStyling';
import PageResizableApi from '@/app/layout/Resizable/design/PageResizableApi';
import PageResizableArticle from '@/app/layout/Resizable/design/PageResizableArticle';
import PageResizableDisabled from '@/app/layout/Resizable/design/PageResizableDisabled';
import PageResizableMain from '@/app/layout/Resizable/design/PageResizableMain';
import PageResizableOrientation from '@/app/layout/Resizable/design/PageResizableOrientation';
import PageResizableRecipes from '@/app/layout/Resizable/design/PageResizableRecipes';
import { Content } from '@/shared/app/components/Content';

type PageResizableContentProps = {
  mainDemoCode: string;
};

export default function PageResizableContent(props: PageResizableContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageResizableTocConstants}>
      <PageResizableArticle />
      <PageResizableMain code={props.mainDemoCode} />
      <PageResizableAnatomy />
      <PageResizableOrientation />
      <PageResizableDisabled />
      <PageResizableStyling />
      <PageResizableAccessibility />
      <PageResizableApi />
      <PageResizableRecipes />
    </Content>
  );
}
