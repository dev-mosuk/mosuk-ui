'use client';

import { PageArticleTocConstants } from '@/app/components/Article/constants/PageArticleToc.constant';
import PageArticleAnatomy from '@/app/components/Article/design/PageArticleAnatomy';
import PageArticleA11y from '@/app/components/Article/design/PageArticleA11y';
import PageArticleStyling from '@/app/components/Article/design/PageArticleStyling';
import PageArticleApi from '@/app/components/Article/design/PageArticleApi';
import PageArticleArticle from '@/app/components/Article/design/PageArticleArticle';
import PageArticleAs from '@/app/components/Article/design/PageArticleAs';
import PageArticleDisabled from '@/app/components/Article/design/PageArticleDisabled';
import PageArticleMain from '@/app/components/Article/design/PageArticleMain';
import PageArticleOrientation from '@/app/components/Article/design/PageArticleOrientation';
import { Content } from '@/shared/app/components/Content';

type PageArticleContentProps = {
  mainDemoCode: string;
};

export default function PageArticleContent(props: PageArticleContentProps) {
  return (
    <Content toc={PageArticleTocConstants}>
      <PageArticleArticle />
      <PageArticleMain code={props.mainDemoCode} />
      <PageArticleAnatomy />
      <PageArticleOrientation />
      <PageArticleDisabled />
      <PageArticleAs />
      <PageArticleStyling />
      <PageArticleA11y />
      <PageArticleApi />
    </Content>
  );
}
