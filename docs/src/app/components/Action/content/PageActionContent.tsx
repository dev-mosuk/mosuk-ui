'use client';

import { PageActionTocConstants } from '@/app/components/Action/constants/PageActionToc.constant';
import PageActionAnatomy from '@/app/components/Action/design/PageActionAnatomy';
import PageActionAnimation from '@/app/components/Action/design/PageActionAnimation';
import PageActionApi from '@/app/components/Action/design/PageActionApi';
import PageActionArticle from '@/app/components/Action/design/PageActionArticle';
import PageActionA11y from '@/app/components/Action/design/PageActionA11y';
import PageActionAs from '@/app/components/Action/design/PageActionAs';
import PageActionStyling from '@/app/components/Action/design/PageActionStyling';
import PageActionDisabled from '@/app/components/Action/design/PageActionDisabled';
import PageActionMain from '@/app/components/Action/design/PageActionMain';
import PageActionPress from '@/app/components/Action/design/PageActionPress';
import { Content } from '@/shared/app/components/Content';

type PageActionContentProps = {
  mainDemoCode: string;
};

export default function PageActionContent(props: PageActionContentProps) {
  return (
    <Content toc={PageActionTocConstants}>
      <PageActionArticle />
      <PageActionMain code={props.mainDemoCode} />
      <PageActionAnatomy />
      <PageActionAnimation />
      <PageActionPress />
      <PageActionDisabled />
      <PageActionAs />
      <PageActionStyling />
      <PageActionA11y />
      <PageActionApi />
    </Content>
  );
}
