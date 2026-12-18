'use client';

import { PageObserverTocConstants } from '@/app/components/Observer/constants/PageObserverToc.constant';
import PageObserverAnatomy from '@/app/components/Observer/design/PageObserverAnatomy';
import PageObserverAccessibility from '@/app/components/Observer/design/PageObserverAccessibility';
import PageObserverStyling from '@/app/components/Observer/design/PageObserverStyling';
import PageObserverApi from '@/app/components/Observer/design/PageObserverApi';
import PageObserverArticle from '@/app/components/Observer/design/PageObserverArticle';
import PageObserverAs from '@/app/components/Observer/design/PageObserverAs';
import PageObserverMain from '@/app/components/Observer/design/PageObserverMain';
import { Content } from '@/shared/app/components/Content';

type PageObserverContentProps = {
  mainDemoCode: string;
};

export default function PageObserverContent(props: PageObserverContentProps) {
  return (
    <Content toc={PageObserverTocConstants}>
      <PageObserverArticle />
      <PageObserverMain code={props.mainDemoCode} />
      <PageObserverAnatomy />
      <PageObserverAs />
      <PageObserverStyling />
      <PageObserverAccessibility />
      <PageObserverApi />
    </Content>
  );
}
