'use client';

import { PageStorageCookieTocConstants } from '@/app/hooks/StorageCookie/constants/PageStorageCookieToc.constant';
import PageStorageCookieApi from '@/app/hooks/StorageCookie/design/PageStorageCookieApi';
import PageStorageCookieArticle from '@/app/hooks/StorageCookie/design/PageStorageCookieArticle';
import PageStorageCookieMain from '@/app/hooks/StorageCookie/design/PageStorageCookieMain';
import PageStorageCookieSetup from '@/app/hooks/StorageCookie/design/PageStorageCookieSetup';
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
