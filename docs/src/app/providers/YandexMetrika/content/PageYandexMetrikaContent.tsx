'use client';

import { PageYandexMetrikaTocConstants } from '@/app/providers/YandexMetrika/constants/PageYandexMetrikaToc.constant';
import PageYandexMetrikaApi from '@/app/providers/YandexMetrika/design/PageYandexMetrikaApi';
import PageYandexMetrikaArticle from '@/app/providers/YandexMetrika/design/PageYandexMetrikaArticle';
import PageYandexMetrikaMain from '@/app/providers/YandexMetrika/design/PageYandexMetrikaMain';
import PageYandexMetrikaSetup from '@/app/providers/YandexMetrika/design/PageYandexMetrikaSetup';
import { Content } from '@/shared/app/components/Content';

type PageYandexMetrikaContentProps = {
  mainDemoCode: string;
};

export default function PageYandexMetrikaContent(props: PageYandexMetrikaContentProps) {
  return (
    <Content toc={PageYandexMetrikaTocConstants}>
      <PageYandexMetrikaArticle />
      <PageYandexMetrikaMain code={props.mainDemoCode} />
      <PageYandexMetrikaSetup />
      <PageYandexMetrikaApi />
    </Content>
  );
}
