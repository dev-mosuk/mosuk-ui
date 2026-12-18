'use client';

import { PageFileTocConstants } from '@/app/components/File/constants/PageFileToc.constant';
import PageFileAnatomy from '@/app/components/File/design/PageFileAnatomy';
import PageFileAnimation from '@/app/components/File/design/PageFileAnimation';
import PageFileApi from '@/app/components/File/design/PageFileApi';
import PageFileArticle from '@/app/components/File/design/PageFileArticle';
import PageFileAs from '@/app/components/File/design/PageFileAs';
import PageFileDisabled from '@/app/components/File/design/PageFileDisabled';
import PageFileFallback from '@/app/components/File/design/PageFileFallback';
import PageFileIcon from '@/app/components/File/design/PageFileIcon';
import PageFileMain from '@/app/components/File/design/PageFileMain';
import PageFilePress from '@/app/components/File/design/PageFilePress';
import PageFileSize from '@/app/components/File/design/PageFileSize';
import PageFileVariant from '@/app/components/File/design/PageFileVariant';
import PageFileStyling from '@/app/components/File/design/PageFileStyling';
import PageFileA11y from '@/app/components/File/design/PageFileA11y';
import { Content } from '@/shared/app/components/Content';

type PageFileContentProps = {
  mainDemoCode: string;
};

export default function PageFileContent(props: PageFileContentProps) {
  return (
    <Content toc={PageFileTocConstants}>
      <PageFileArticle />
      <PageFileMain code={props.mainDemoCode} />
      <PageFileAnatomy />
      <PageFileSize />
      <PageFileVariant />
      <PageFileFallback />
      <PageFileIcon />
      <PageFilePress />
      <PageFileAnimation />
      <PageFileDisabled />
      <PageFileAs />
      <PageFileStyling />

      <PageFileA11y />

      <PageFileApi />
    </Content>
  );
}
