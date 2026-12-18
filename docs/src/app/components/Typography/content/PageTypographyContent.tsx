'use client';

import { PageTypographyTocConstants } from '@/app/components/Typography/constants/PageTypographyToc.constant';
import PageTypographyAnatomy from '@/app/components/Typography/design/PageTypographyAnatomy';
import PageTypographyAnimation from '@/app/components/Typography/design/PageTypographyAnimation';
import PageTypographyA11y from '@/app/components/Typography/design/PageTypographyA11y';
import PageTypographyStyling from '@/app/components/Typography/design/PageTypographyStyling';
import PageTypographyApi from '@/app/components/Typography/design/PageTypographyApi';
import PageTypographyArticle from '@/app/components/Typography/design/PageTypographyArticle';
import PageTypographyAs from '@/app/components/Typography/design/PageTypographyAs';
import PageTypographyColor from '@/app/components/Typography/design/PageTypographyColor';
import PageTypographyMain from '@/app/components/Typography/design/PageTypographyMain';
import PageTypographyMuted from '@/app/components/Typography/design/PageTypographyMuted';
import PageTypographyPress from '@/app/components/Typography/design/PageTypographyPress';
import PageTypographyTruncate from '@/app/components/Typography/design/PageTypographyTruncate';
import PageTypographyType from '@/app/components/Typography/design/PageTypographyType';
import { Content } from '@/shared/app/components/Content';

type PageTypographyContentProps = {
  mainDemoCode: string;
};

export default function PageTypographyContent(props: PageTypographyContentProps) {
  return (
    <Content toc={PageTypographyTocConstants}>
      <PageTypographyArticle />
      <PageTypographyMain code={props.mainDemoCode} />
      <PageTypographyAnatomy />
      <PageTypographyType />
      <PageTypographyColor />
      <PageTypographyMuted />
      <PageTypographyAnimation />
      <PageTypographyPress />
      <PageTypographyTruncate />
      <PageTypographyAs />
      <PageTypographyStyling />
      <PageTypographyA11y />
      <PageTypographyApi />
    </Content>
  );
}
