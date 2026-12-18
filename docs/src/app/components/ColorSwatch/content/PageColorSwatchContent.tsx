'use client';

import { PageColorSwatchTocConstants } from '@/app/components/ColorSwatch/constants/PageColorSwatchToc.constant';
import PageColorSwatchAnatomy from '@/app/components/ColorSwatch/design/PageColorSwatchAnatomy';
import PageColorSwatchApi from '@/app/components/ColorSwatch/design/PageColorSwatchApi';
import PageColorSwatchArticle from '@/app/components/ColorSwatch/design/PageColorSwatchArticle';
import PageColorSwatchMain from '@/app/components/ColorSwatch/design/PageColorSwatchMain';
import { Content } from '@/shared/app/components/Content';

type PageColorSwatchContentProps = {
  mainDemoCode: string;
};

export default function PageColorSwatchContent(props: PageColorSwatchContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageColorSwatchTocConstants}>
      <PageColorSwatchArticle />
      <PageColorSwatchMain code={props.mainDemoCode} />
      <PageColorSwatchAnatomy />
      <PageColorSwatchApi />
    </Content>
  );
}