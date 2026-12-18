'use client';

import { PageYandexMapTocConstants } from '@/app/blocks/YandexMap/constants/PageYandexMapToc.constant';
import PageYandexMapApi from '@/app/blocks/YandexMap/design/PageYandexMapApi';
import PageYandexMapArticle from '@/app/blocks/YandexMap/design/PageYandexMapArticle';
import PageYandexMapFeature from '@/app/blocks/YandexMap/design/PageYandexMapFeature';
import PageYandexMapMain from '@/app/blocks/YandexMap/design/PageYandexMapMain';
import PageYandexMapMarker from '@/app/blocks/YandexMap/design/PageYandexMapMarker';
import PageYandexMapSetup from '@/app/blocks/YandexMap/design/PageYandexMapSetup';
import { Content } from '@/shared/app/components/Content';

type PageYandexMapContentProps = {
  mainDemoCode: string;
};

export default function PageYandexMapContent(props: PageYandexMapContentProps) {
  return (
    <Content toc={PageYandexMapTocConstants}>
      <PageYandexMapArticle />
      <PageYandexMapMain code={props.mainDemoCode} />
      <PageYandexMapMarker />
      <PageYandexMapFeature />
      <PageYandexMapSetup />
      <PageYandexMapApi />
    </Content>
  );
}
