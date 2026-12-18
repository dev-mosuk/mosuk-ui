'use client';

import { PageSeparatorTocConstants } from '@/app/components/Separator/constants/PageSeparatorToc.constant';
import PageSeparatorAnatomy from '@/app/components/Separator/design/PageSeparatorAnatomy';
import PageSeparatorAccessibility from '@/app/components/Separator/design/PageSeparatorAccessibility';
import PageSeparatorStyling from '@/app/components/Separator/design/PageSeparatorStyling';
import PageSeparatorApi from '@/app/components/Separator/design/PageSeparatorApi';
import PageSeparatorArticle from '@/app/components/Separator/design/PageSeparatorArticle';
import PageSeparatorAs from '@/app/components/Separator/design/PageSeparatorAs';
import PageSeparatorBody from '@/app/components/Separator/design/PageSeparatorBody';
import PageSeparatorMain from '@/app/components/Separator/design/PageSeparatorMain';
import PageSeparatorVariant from '@/app/components/Separator/design/PageSeparatorVariant';
import PageSeparatorVertical from '@/app/components/Separator/design/PageSeparatorVertical';
import { Content } from '@/shared/app/components/Content';

type PageSeparatorContentProps = {
  mainDemoCode: string;
};

export default function PageSeparatorContent(props: PageSeparatorContentProps) {
  return (
    <Content toc={PageSeparatorTocConstants}>
      <PageSeparatorArticle />
      <PageSeparatorMain code={props.mainDemoCode} />
      <PageSeparatorAnatomy />
      <PageSeparatorVariant />
      <PageSeparatorVertical />
      <PageSeparatorBody />
      <PageSeparatorAs />
      <PageSeparatorStyling />
      <PageSeparatorAccessibility />
      <PageSeparatorApi />
    </Content>
  );
}
