'use client';

import { PageColorFieldTocConstants } from '@/app/components/ColorField/constants/PageColorFieldToc.constant';
import PageColorFieldAccessibility from '@/app/components/ColorField/design/PageColorFieldAccessibility';
import PageColorFieldAnatomy from '@/app/components/ColorField/design/PageColorFieldAnatomy';
import PageColorFieldApi from '@/app/components/ColorField/design/PageColorFieldApi';
import PageColorFieldArticle from '@/app/components/ColorField/design/PageColorFieldArticle';
import PageColorFieldMain from '@/app/components/ColorField/design/PageColorFieldMain';
import PageColorFieldStyling from '@/app/components/ColorField/design/PageColorFieldStyling';
import { Content } from '@/shared/app/components/Content';

type PageColorFieldContentProps = {
  mainDemoCode: string;
};

export default function PageColorFieldContent(props: PageColorFieldContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageColorFieldTocConstants}>
      <PageColorFieldArticle />
      <PageColorFieldMain code={props.mainDemoCode} />
      <PageColorFieldAnatomy />
      <PageColorFieldStyling />
      <PageColorFieldAccessibility />
      <PageColorFieldApi />
    </Content>
  );
}