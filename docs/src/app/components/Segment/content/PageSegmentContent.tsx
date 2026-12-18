'use client';

import { PageSegmentTocConstants } from '@/app/components/Segment/constants/PageSegmentToc.constant';
import PageSegmentAnatomy from '@/app/components/Segment/design/PageSegmentAnatomy';
import PageSegmentApi from '@/app/components/Segment/design/PageSegmentApi';
import PageSegmentArticle from '@/app/components/Segment/design/PageSegmentArticle';
import PageSegmentDisabled from '@/app/components/Segment/design/PageSegmentDisabled';
import PageSegmentMain from '@/app/components/Segment/design/PageSegmentMain';
import PageSegmentOrientation from '@/app/components/Segment/design/PageSegmentOrientation';
import PageSegmentScroll from '@/app/components/Segment/design/PageSegmentScroll';
import PageSegmentSize from '@/app/components/Segment/design/PageSegmentSize';
import PageSegmentA11y from '@/app/components/Segment/design/PageSegmentA11y';
import PageSegmentSkeleton from '@/app/components/Segment/design/PageSegmentSkeleton';
import PageSegmentStyling from '@/app/components/Segment/design/PageSegmentStyling';
import PageSegmentVariant from '@/app/components/Segment/design/PageSegmentVariant';
import { Content } from '@/shared/app/components/Content';

type PageSegmentContentProps = {
  mainDemoCode: string;
};

export default function PageSegmentContent(props: PageSegmentContentProps) {
  return (
    <Content toc={PageSegmentTocConstants}>
      <PageSegmentArticle />
      <PageSegmentMain code={props.mainDemoCode} />
      <PageSegmentAnatomy />
      <PageSegmentVariant />
      <PageSegmentSize />
      <PageSegmentOrientation />
      <PageSegmentDisabled />
      <PageSegmentScroll />
      <PageSegmentSkeleton />
      <PageSegmentStyling />
      <PageSegmentA11y />
      <PageSegmentApi />
    </Content>
  );
}
