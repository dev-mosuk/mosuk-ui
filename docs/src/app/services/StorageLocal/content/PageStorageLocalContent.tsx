'use client';

import { PageStorageLocalTocConstants } from '@/app/services/StorageLocal/constants/PageStorageLocalToc.constant';
import PageStorageLocalApi from '@/app/services/StorageLocal/design/PageStorageLocalApi';
import PageStorageLocalArticle from '@/app/services/StorageLocal/design/PageStorageLocalArticle';
import PageStorageLocalMain from '@/app/services/StorageLocal/design/PageStorageLocalMain';
import PageStorageLocalSetup from '@/app/services/StorageLocal/design/PageStorageLocalSetup';
import { Content } from '@/shared/app/components/Content';

type PageStorageLocalContentProps = {
  mainDemoCode: string;
};

export default function PageStorageLocalContent(props: PageStorageLocalContentProps) {
  return (
    <Content toc={PageStorageLocalTocConstants}>
      <PageStorageLocalArticle />
      <PageStorageLocalMain code={props.mainDemoCode} />
      <PageStorageLocalSetup />
      <PageStorageLocalApi />
    </Content>
  );
}
