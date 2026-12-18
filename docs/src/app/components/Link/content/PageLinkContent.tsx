'use client';

import { PageLinkTocConstants } from '@/app/components/Link/constants/PageLinkToc.constant';
import PageLinkAnatomy from '@/app/components/Link/design/PageLinkAnatomy';
import PageLinkA11y from '@/app/components/Link/design/PageLinkA11y';
import PageLinkStyling from '@/app/components/Link/design/PageLinkStyling';
import PageLinkApi from '@/app/components/Link/design/PageLinkApi';
import PageLinkArticle from '@/app/components/Link/design/PageLinkArticle';
import PageLinkDisabled from '@/app/components/Link/design/PageLinkDisabled';
import PageLinkMain from '@/app/components/Link/design/PageLinkMain';
import PageLinkUnderline from '@/app/components/Link/design/PageLinkUnderline';
import PageLinkVariant from '@/app/components/Link/design/PageLinkVariant';
import { Content } from '@/shared/app/components/Content';

type PageLinkContentProps = {
  mainDemoCode: string;
};

export default function PageLinkContent(props: PageLinkContentProps) {
  return (
    <Content toc={PageLinkTocConstants}>
      <PageLinkArticle />
      <PageLinkMain code={props.mainDemoCode} />
      <PageLinkAnatomy />
      <PageLinkVariant />
      <PageLinkUnderline />
      <PageLinkDisabled />
      <PageLinkStyling />
      <PageLinkA11y />
      <PageLinkApi />
    </Content>
  );
}
