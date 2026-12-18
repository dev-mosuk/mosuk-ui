'use client';

import { PageDrawerTocConstants } from '@/app/components/Drawer/constants/PageDrawerToc.constant';
import PageDrawerAnatomy from '@/app/components/Drawer/design/PageDrawerAnatomy';
import PageDrawerAccessibility from '@/app/components/Drawer/design/PageDrawerAccessibility';
import PageDrawerStyling from '@/app/components/Drawer/design/PageDrawerStyling';
import PageDrawerApi from '@/app/components/Drawer/design/PageDrawerApi';
import PageDrawerArticle from '@/app/components/Drawer/design/PageDrawerArticle';
import PageDrawerControlled from '@/app/components/Drawer/design/PageDrawerControlled';
import PageDrawerDirection from '@/app/components/Drawer/design/PageDrawerDirection';
import PageDrawerHandle from '@/app/components/Drawer/design/PageDrawerHandle';
import PageDrawerMain from '@/app/components/Drawer/design/PageDrawerMain';
import PageDrawerScrollable from '@/app/components/Drawer/design/PageDrawerScrollable';
import PageDrawerVariant from '@/app/components/Drawer/design/PageDrawerVariant';
import { Content } from '@/shared/app/components/Content';

type PageDrawerContentProps = {
  mainDemoCode: string;
};

export default function PageDrawerContent(props: PageDrawerContentProps) {
  return (
    <Content toc={PageDrawerTocConstants}>
      <PageDrawerArticle />
      <PageDrawerMain code={props.mainDemoCode} />
      <PageDrawerAnatomy />
      <PageDrawerDirection />
      <PageDrawerVariant />
      <PageDrawerHandle />
      <PageDrawerScrollable />
      <PageDrawerControlled />
      <PageDrawerStyling />
      <PageDrawerAccessibility />
      <PageDrawerApi />
    </Content>
  );
}
