'use client';

import { PageStorageLocalTocConstants } from '@/app/hooks/StorageLocal/constants/PageStorageLocalToc.constant';
import PageStorageLocalApi from '@/app/hooks/StorageLocal/design/PageStorageLocalApi';
import PageStorageLocalArticle from '@/app/hooks/StorageLocal/design/PageStorageLocalArticle';
import PageStorageLocalMain from '@/app/hooks/StorageLocal/design/PageStorageLocalMain';
import PageStorageLocalSetup from '@/app/hooks/StorageLocal/design/PageStorageLocalSetup';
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
