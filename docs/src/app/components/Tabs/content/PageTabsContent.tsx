'use client';

import { PageTabsTocConstants } from '@/app/components/Tabs/constants/PageTabsToc.constant';
import PageTabsAnatomy from '@/app/components/Tabs/design/PageTabsAnatomy';
import PageTabsA11y from '@/app/components/Tabs/design/PageTabsA11y';
import PageTabsApi from '@/app/components/Tabs/design/PageTabsApi';
import PageTabsStyling from '@/app/components/Tabs/design/PageTabsStyling';
import PageTabsArticle from '@/app/components/Tabs/design/PageTabsArticle';
import PageTabsDisabled from '@/app/components/Tabs/design/PageTabsDisabled';
import PageTabsMain from '@/app/components/Tabs/design/PageTabsMain';
import PageTabsOrientation from '@/app/components/Tabs/design/PageTabsOrientation';
import PageTabsOverflow from '@/app/components/Tabs/design/PageTabsOverflow';
import PageTabsShadow from '@/app/components/Tabs/design/PageTabsShadow';
import PageTabsSize from '@/app/components/Tabs/design/PageTabsSize';
import PageTabsVariant from '@/app/components/Tabs/design/PageTabsVariant';
import { Content } from '@/shared/app/components/Content';

type PageTabsContentProps = {
  mainDemoCode: string;
};

export default function PageTabsContent(props: PageTabsContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageTabsTocConstants}>
      <PageTabsArticle />
      <PageTabsMain code={props.mainDemoCode} />
      <PageTabsAnatomy />
      <PageTabsVariant />
      <PageTabsOrientation />
      <PageTabsSize />
      <PageTabsDisabled />
      <PageTabsOverflow />
      <PageTabsShadow />
      <PageTabsStyling />
      <PageTabsA11y />
      <PageTabsApi />
    </Content>
  );
}
