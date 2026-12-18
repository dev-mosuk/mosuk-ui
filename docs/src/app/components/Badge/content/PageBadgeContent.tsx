'use client';

import { PageBadgeTocConstants } from '@/app/components/Badge/constants/PageBadgeToc.constant';
import PageBadgeAnatomy from '@/app/components/Badge/design/PageBadgeAnatomy';
import PageBadgeA11y from '@/app/components/Badge/design/PageBadgeA11y';
import PageBadgeStyling from '@/app/components/Badge/design/PageBadgeStyling';
import PageBadgeApi from '@/app/components/Badge/design/PageBadgeApi';
import PageBadgeArticle from '@/app/components/Badge/design/PageBadgeArticle';
import PageBadgeMain from '@/app/components/Badge/design/PageBadgeMain';
import PageBadgePlacement from '@/app/components/Badge/design/PageBadgePlacement';
import PageBadgePress from '@/app/components/Badge/design/PageBadgePress';
import PageBadgeVariant from '@/app/components/Badge/design/PageBadgeVariant';
import { Content } from '@/shared/app/components/Content';

type PageBadgeContentProps = {
  mainDemoCode: string;
};

export default function PageBadgeContent(props: PageBadgeContentProps) {
  return (
    <Content toc={PageBadgeTocConstants}>
      <PageBadgeArticle />
      <PageBadgeMain code={props.mainDemoCode} />
      <PageBadgeAnatomy />
      <PageBadgeVariant />
      <PageBadgePress />
      <PageBadgePlacement />
      <PageBadgeStyling />
      <PageBadgeA11y />
      <PageBadgeApi />
    </Content>
  );
}
