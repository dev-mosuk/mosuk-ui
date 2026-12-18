'use client';

import { PageMainTocConstants } from '@/app/main/constants/PageMainToc.constant';
import PageMainAs from '@/app/main/design/PageMainAs';
import PageMainEntries from '@/app/main/design/PageMainEntries';
import PageMainHeader from '@/app/main/design/PageMainHeader';
import PageMainLayers from '@/app/main/design/PageMainLayers';
import PageMainSkeleton from '@/app/main/design/PageMainSkeleton';
import PageMainStack from '@/app/main/design/PageMainStack';
import PageMainTreeShake from '@/app/main/design/PageMainTreeShake';
import PageMainUtilities from '@/app/main/design/PageMainUtilities';
import { Content } from '@/shared/app/components/Content';

export default function PageMainContent() {
  return (
    <Content toc={PageMainTocConstants}>
      <PageMainHeader />
      <PageMainTreeShake />
      <PageMainLayers />
      <PageMainUtilities />
      <PageMainAs />
      <PageMainSkeleton />
      <PageMainEntries />
      <PageMainStack />
    </Content>
  );
}
