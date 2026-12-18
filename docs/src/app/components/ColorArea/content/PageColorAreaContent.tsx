'use client';

import { PageColorAreaTocConstants } from '@/app/components/ColorArea/constants/PageColorAreaToc.constant';
import PageColorAreaAnatomy from '@/app/components/ColorArea/design/PageColorAreaAnatomy';
import PageColorAreaApi from '@/app/components/ColorArea/design/PageColorAreaApi';
import PageColorAreaArticle from '@/app/components/ColorArea/design/PageColorAreaArticle';
import PageColorAreaMain from '@/app/components/ColorArea/design/PageColorAreaMain';
import { Content } from '@/shared/app/components/Content';

type PageColorAreaContentProps = {
  mainDemoCode: string;
};

export default function PageColorAreaContent(props: PageColorAreaContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageColorAreaTocConstants}>
      <PageColorAreaArticle />
      <PageColorAreaMain code={props.mainDemoCode} />
      <PageColorAreaAnatomy />
      <PageColorAreaApi />
    </Content>
  );
}