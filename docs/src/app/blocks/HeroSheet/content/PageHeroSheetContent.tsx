'use client';

import { PageHeroSheetTocConstants } from '@/app/blocks/HeroSheet/constants/PageHeroSheetToc.constant';
import PageHeroSheetAnatomy from '@/app/blocks/HeroSheet/design/PageHeroSheetAnatomy';
import PageHeroSheetApi from '@/app/blocks/HeroSheet/design/PageHeroSheetApi';
import PageHeroSheetArticle from '@/app/blocks/HeroSheet/design/PageHeroSheetArticle';
import PageHeroSheetControlled from '@/app/blocks/HeroSheet/design/PageHeroSheetControlled';
import PageHeroSheetDirection from '@/app/blocks/HeroSheet/design/PageHeroSheetDirection';
import PageHeroSheetDisabled from '@/app/blocks/HeroSheet/design/PageHeroSheetDisabled';
import PageHeroSheetAccessibility from '@/app/blocks/HeroSheet/design/PageHeroSheetAccessibility';
import PageHeroSheetMain from '@/app/blocks/HeroSheet/design/PageHeroSheetMain';
import PageHeroSheetStyling from '@/app/blocks/HeroSheet/design/PageHeroSheetStyling';
import PageHeroSheetMode from '@/app/blocks/HeroSheet/design/PageHeroSheetMode';
import PageHeroSheetVariant from '@/app/blocks/HeroSheet/design/PageHeroSheetVariant';
import { Content } from '@/shared/app/components/Content';

type PageHeroSheetContentProps = {
  mainDemoCode: string;
};

export default function PageHeroSheetContent(props: PageHeroSheetContentProps) {
  return (
    <Content toc={PageHeroSheetTocConstants}>
      <PageHeroSheetArticle />
      <PageHeroSheetMain code={props.mainDemoCode} />
      <PageHeroSheetAnatomy />
      <PageHeroSheetDirection />
      <PageHeroSheetVariant />
      <PageHeroSheetMode />
      <PageHeroSheetControlled />
      <PageHeroSheetDisabled />
      <PageHeroSheetStyling />
      <PageHeroSheetAccessibility />
      <PageHeroSheetApi />
    </Content>
  );
}
