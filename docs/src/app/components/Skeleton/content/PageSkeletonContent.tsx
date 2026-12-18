'use client';

import { PageSkeletonTocConstants } from '@/app/components/Skeleton/constants/PageSkeletonToc.constant';
import PageSkeletonAnatomy from '@/app/components/Skeleton/design/PageSkeletonAnatomy';
import PageSkeletonAnimation from '@/app/components/Skeleton/design/PageSkeletonAnimation';
import PageSkeletonA11y from '@/app/components/Skeleton/design/PageSkeletonA11y';
import PageSkeletonApi from '@/app/components/Skeleton/design/PageSkeletonApi';
import PageSkeletonStyling from '@/app/components/Skeleton/design/PageSkeletonStyling';
import PageSkeletonArticle from '@/app/components/Skeleton/design/PageSkeletonArticle';
import PageSkeletonAs from '@/app/components/Skeleton/design/PageSkeletonAs';
import PageSkeletonGrid from '@/app/components/Skeleton/design/PageSkeletonGrid';
import PageSkeletonList from '@/app/components/Skeleton/design/PageSkeletonList';
import PageSkeletonMain from '@/app/components/Skeleton/design/PageSkeletonMain';
import PageSkeletonProfile from '@/app/components/Skeleton/design/PageSkeletonProfile';
import PageSkeletonVariant from '@/app/components/Skeleton/design/PageSkeletonVariant';
import { Content } from '@/shared/app/components/Content';

type PageSkeletonContentProps = {
  mainDemoCode: string;
};

export default function PageSkeletonContent(props: PageSkeletonContentProps) {
  return (
    <Content toc={PageSkeletonTocConstants}>
      <PageSkeletonArticle />
      <PageSkeletonMain code={props.mainDemoCode} />
      <PageSkeletonAnatomy />
      <PageSkeletonAnimation />
      <PageSkeletonVariant />
      <PageSkeletonProfile />
      <PageSkeletonList />
      <PageSkeletonGrid />
      <PageSkeletonAs />
      <PageSkeletonStyling />
      <PageSkeletonA11y />
      <PageSkeletonApi />
    </Content>
  );
}
