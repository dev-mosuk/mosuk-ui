'use client';

import { PageThemeTocConstants } from '@/app/hooks/Theme/constants/PageThemeToc.constant';
import PageThemeApi from '@/app/hooks/Theme/design/PageThemeApi';
import PageThemeArticle from '@/app/hooks/Theme/design/PageThemeArticle';
import PageThemeMain from '@/app/hooks/Theme/design/PageThemeMain';
import PageThemeSetup from '@/app/hooks/Theme/design/PageThemeSetup';
import { Content } from '@/shared/app/components/Content';

type PageThemeContentProps = {
  mainDemoCode: string;
};

export default function PageThemeContent(props: PageThemeContentProps) {
  return (
    <Content toc={PageThemeTocConstants}>
      <PageThemeArticle />
      <PageThemeMain code={props.mainDemoCode} />
      <PageThemeSetup />
      <PageThemeApi />
    </Content>
  );
}
