'use client';

import { PageImageTocConstants } from '@/app/components/Image/constants/PageImageToc.constant';
import PageImageAnatomy from '@/app/components/Image/design/PageImageAnatomy';
import PageImageAnimation from '@/app/components/Image/design/PageImageAnimation';
import PageImageApi from '@/app/components/Image/design/PageImageApi';
import PageImageArticle from '@/app/components/Image/design/PageImageArticle';
import PageImageAs from '@/app/components/Image/design/PageImageAs';
import PageImageFallback from '@/app/components/Image/design/PageImageFallback';
import PageImageLoading from '@/app/components/Image/design/PageImageLoading';
import PageImageMain from '@/app/components/Image/design/PageImageMain';
import PageImagePress from '@/app/components/Image/design/PageImagePress';
import PageImageSize from '@/app/components/Image/design/PageImageSize';
import PageImageVariant from '@/app/components/Image/design/PageImageVariant';
import { Content } from '@/shared/app/components/Content';

type PageImageContentProps = {
  mainDemoCode: string;
};

export default function PageImageContent(props: PageImageContentProps) {
  return (
    <Content toc={PageImageTocConstants}>
      <PageImageArticle />
      <PageImageMain code={props.mainDemoCode} />
      <PageImageAnatomy />
      <PageImageSize />
      <PageImageVariant />
      <PageImageFallback />
      <PageImageLoading />
      <PageImagePress />
      <PageImageAnimation />
      <PageImageAs />
      <PageImageApi />
    </Content>
  );
}
