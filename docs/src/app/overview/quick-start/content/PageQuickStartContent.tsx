'use client';

import { PageQuickStartTocConstants } from '@/app/overview/quick-start/constants/PageQuickStartToc.constant';
import PageQuickStartArticle from '@/app/overview/quick-start/design/PageQuickStartArticle';
import PageQuickStartOrder from '@/app/overview/quick-start/design/PageQuickStartOrder';
import PageQuickStartStep1 from '@/app/overview/quick-start/design/PageQuickStartStep1';
import PageQuickStartStep2 from '@/app/overview/quick-start/design/PageQuickStartStep2';
import PageQuickStartStep3 from '@/app/overview/quick-start/design/PageQuickStartStep3';
import { Content } from '@/shared/app/components/Content';

export default function PageQuickStartContent() {
  return (
    <Content toc={PageQuickStartTocConstants}>
      <PageQuickStartArticle />
      <PageQuickStartStep1 />
      <PageQuickStartStep2 />
      <PageQuickStartOrder />
      <PageQuickStartStep3 />
    </Content>
  );
}
