'use client';

import { PageYandexMapTocConstants } from '@/app/providers/YandexMap/constants/PageYandexMapToc.constant';
import PageYandexMapApi from '@/app/providers/YandexMap/design/PageYandexMapApi';
import PageYandexMapArticle from '@/app/providers/YandexMap/design/PageYandexMapArticle';
import PageYandexMapMain from '@/app/providers/YandexMap/design/PageYandexMapMain';
import PageYandexMapSetup from '@/app/providers/YandexMap/design/PageYandexMapSetup';
import { Content } from '@/shared/app/components/Content';

type PageYandexMapContentProps = {
  mainDemoCode: string;
};

export default function PageYandexMapContent(props: PageYandexMapContentProps) {
  return (
    <Content toc={PageYandexMapTocConstants}>
      <PageYandexMapArticle />
      <PageYandexMapMain code={props.mainDemoCode} />
      <PageYandexMapSetup />
      <PageYandexMapApi />
    </Content>
  );
}
