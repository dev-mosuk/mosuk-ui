'use client';

import { PageScrollShadowTocConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowToc.constant';
import PageScrollShadowAnatomy from '@/app/components/ScrollShadow/design/PageScrollShadowAnatomy';
import PageScrollShadowAccessibility from '@/app/components/ScrollShadow/design/PageScrollShadowAccessibility';
import PageScrollShadowStyling from '@/app/components/ScrollShadow/design/PageScrollShadowStyling';
import PageScrollShadowApi from '@/app/components/ScrollShadow/design/PageScrollShadowApi';
import PageScrollShadowArticle from '@/app/components/ScrollShadow/design/PageScrollShadowArticle';
import PageScrollShadowHideScrollbar from '@/app/components/ScrollShadow/design/PageScrollShadowHideScrollbar';
import PageScrollShadowMain from '@/app/components/ScrollShadow/design/PageScrollShadowMain';
import PageScrollShadowOrientation from '@/app/components/ScrollShadow/design/PageScrollShadowOrientation';
import PageScrollShadowRecipes from '@/app/components/ScrollShadow/design/PageScrollShadowRecipes';
import PageScrollShadowSize from '@/app/components/ScrollShadow/design/PageScrollShadowSize';
import PageScrollShadowVariant from '@/app/components/ScrollShadow/design/PageScrollShadowVariant';
import PageScrollShadowVisibility from '@/app/components/ScrollShadow/design/PageScrollShadowVisibility';
import { Content } from '@/shared/app/components/Content';

type PageScrollShadowContentProps = {
  mainDemoCode: string;
};

export default function PageScrollShadowContent(props: PageScrollShadowContentProps) {
  return (
    <Content toc={PageScrollShadowTocConstants}>
      <PageScrollShadowArticle />
      <PageScrollShadowMain code={props.mainDemoCode} />
      <PageScrollShadowAnatomy />
      <PageScrollShadowOrientation />
      <PageScrollShadowSize />
      <PageScrollShadowVariant />
      <PageScrollShadowHideScrollbar />
      <PageScrollShadowVisibility />
      <PageScrollShadowStyling />
      <PageScrollShadowAccessibility />
      <PageScrollShadowApi />
      <PageScrollShadowRecipes />
    </Content>
  );
}
