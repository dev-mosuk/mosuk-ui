'use client';

import { PageNavigationMenuTocConstants } from '@/app/components/NavigationMenu/constants/PageNavigationMenuToc.constant';
import PageNavigationMenuAnatomy from '@/app/components/NavigationMenu/design/PageNavigationMenuAnatomy';
import PageNavigationMenuAccessibility from '@/app/components/NavigationMenu/design/PageNavigationMenuAccessibility';
import PageNavigationMenuStyling from '@/app/components/NavigationMenu/design/PageNavigationMenuStyling';
import PageNavigationMenuApi from '@/app/components/NavigationMenu/design/PageNavigationMenuApi';
import PageNavigationMenuArticle from '@/app/components/NavigationMenu/design/PageNavigationMenuArticle';
import PageNavigationMenuMain from '@/app/components/NavigationMenu/design/PageNavigationMenuMain';
import PageNavigationMenuVariant from '@/app/components/NavigationMenu/design/PageNavigationMenuVariant';
import { Content } from '@/shared/app/components/Content';

type PageNavigationMenuContentProps = {
  mainDemoCode: string;
};

export default function PageNavigationMenuContent(props: PageNavigationMenuContentProps) {
  return (
    <Content toc={PageNavigationMenuTocConstants}>
      <PageNavigationMenuArticle />
      <PageNavigationMenuMain code={props.mainDemoCode} />
      <PageNavigationMenuAnatomy />
      <PageNavigationMenuVariant />
      <PageNavigationMenuStyling />
      <PageNavigationMenuAccessibility />
      <PageNavigationMenuApi />
    </Content>
  );
}
