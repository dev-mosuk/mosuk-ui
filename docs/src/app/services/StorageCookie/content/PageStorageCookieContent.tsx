'use client';

import { PageStorageCookieTocConstants } from '@/app/services/StorageCookie/constants/PageStorageCookieToc.constant';
import PageStorageCookieApi from '@/app/services/StorageCookie/design/PageStorageCookieApi';
import PageStorageCookieArticle from '@/app/services/StorageCookie/design/PageStorageCookieArticle';
import PageStorageCookieMain from '@/app/services/StorageCookie/design/PageStorageCookieMain';
import PageStorageCookieSetup from '@/app/services/StorageCookie/design/PageStorageCookieSetup';
import { Content } from '@/shared/app/components/Content';

type PageStorageCookieContentProps = {
  mainDemoCode: string;
};

export default function PageStorageCookieContent(props: PageStorageCookieContentProps) {
  return (
    <Content toc={PageStorageCookieTocConstants}>
      <PageStorageCookieArticle />
      <PageStorageCookieMain code={props.mainDemoCode} />
      <PageStorageCookieSetup />
      <PageStorageCookieApi />
    </Content>
  );
}
