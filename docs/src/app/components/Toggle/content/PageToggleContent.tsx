'use client';

import { PageToggleTocConstants } from '@/app/components/Toggle/constants/PageToggleToc.constant';
import PageToggleAnatomy from '@/app/components/Toggle/design/PageToggleAnatomy';
import PageToggleApi from '@/app/components/Toggle/design/PageToggleApi';
import PageToggleArticle from '@/app/components/Toggle/design/PageToggleArticle';
import PageToggleDisabled from '@/app/components/Toggle/design/PageToggleDisabled';
import PageToggleMain from '@/app/components/Toggle/design/PageToggleMain';
import PageToggleOrientation from '@/app/components/Toggle/design/PageToggleOrientation';
import PageToggleScroll from '@/app/components/Toggle/design/PageToggleScroll';
import PageToggleA11y from '@/app/components/Toggle/design/PageToggleA11y';
import PageToggleSkeleton from '@/app/components/Toggle/design/PageToggleSkeleton';
import PageToggleStyling from '@/app/components/Toggle/design/PageToggleStyling';
import PageToggleVariant from '@/app/components/Toggle/design/PageToggleVariant';
import { Content } from '@/shared/app/components/Content';

type PageToggleContentProps = {
  mainDemoCode: string;
};

export default function PageToggleContent(props: PageToggleContentProps) {
  return (
    <Content toc={PageToggleTocConstants}>
      <PageToggleArticle />
      <PageToggleMain code={props.mainDemoCode} />
      <PageToggleAnatomy />
      <PageToggleVariant />
      <PageToggleOrientation />
      <PageToggleDisabled />
      <PageToggleScroll />
      <PageToggleSkeleton />
      <PageToggleStyling />
      <PageToggleA11y />
      <PageToggleApi />
    </Content>
  );
}
