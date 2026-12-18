'use client';

import { PageThemeTocConstants } from '@/app/providers/Theme/constants/PageThemeToc.constant';
import PageThemeApi from '@/app/providers/Theme/design/PageThemeApi';
import PageThemeArticle from '@/app/providers/Theme/design/PageThemeArticle';
import PageThemeMain from '@/app/providers/Theme/design/PageThemeMain';
import PageThemeSetup from '@/app/providers/Theme/design/PageThemeSetup';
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
