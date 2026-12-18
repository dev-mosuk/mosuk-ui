'use client';

import { PageCardTocConstants } from '@/app/components/Card/constants/PageCardToc.constant';
import PageCardAnatomy from '@/app/components/Card/design/PageCardAnatomy';
import PageCardAnimation from '@/app/components/Card/design/PageCardAnimation';
import PageCardAccessibility from '@/app/components/Card/design/PageCardAccessibility';
import PageCardStyling from '@/app/components/Card/design/PageCardStyling';
import PageCardApi from '@/app/components/Card/design/PageCardApi';
import PageCardArticle from '@/app/components/Card/design/PageCardArticle';
import PageCardAs from '@/app/components/Card/design/PageCardAs';
import PageCardDisabled from '@/app/components/Card/design/PageCardDisabled';
import PageCardMain from '@/app/components/Card/design/PageCardMain';
import PageCardPress from '@/app/components/Card/design/PageCardPress';
import PageCardVariant from '@/app/components/Card/design/PageCardVariant';
import { Content } from '@/shared/app/components/Content';

type PageCardContentProps = {
  mainDemoCode: string;
};

export default function PageCardContent(props: PageCardContentProps) {
  return (
    <Content toc={PageCardTocConstants}>
      <PageCardArticle />
      <PageCardMain code={props.mainDemoCode} />
      <PageCardAnatomy />
      <PageCardVariant />
      <PageCardPress />
      <PageCardAnimation />
      <PageCardDisabled />
      <PageCardAs />
      <PageCardStyling />
      <PageCardAccessibility />
      <PageCardApi />
    </Content>
  );
}
