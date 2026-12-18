'use client';

import { PageEmptyTocConstants } from '@/app/components/Empty/constants/PageEmptyToc.constant';
import PageEmptyAnatomy from '@/app/components/Empty/design/PageEmptyAnatomy';
import PageEmptyAnimation from '@/app/components/Empty/design/PageEmptyAnimation';
import PageEmptyA11y from '@/app/components/Empty/design/PageEmptyA11y';
import PageEmptyApi from '@/app/components/Empty/design/PageEmptyApi';
import PageEmptyStyling from '@/app/components/Empty/design/PageEmptyStyling';
import PageEmptyArticle from '@/app/components/Empty/design/PageEmptyArticle';
import PageEmptyAs from '@/app/components/Empty/design/PageEmptyAs';
import PageEmptyButtons from '@/app/components/Empty/design/PageEmptyButtons';
import PageEmptyDisabled from '@/app/components/Empty/design/PageEmptyDisabled';
import PageEmptyMain from '@/app/components/Empty/design/PageEmptyMain';
import PageEmptyPress from '@/app/components/Empty/design/PageEmptyPress';
import PageEmptyVariant from '@/app/components/Empty/design/PageEmptyVariant';
import { Content } from '@/shared/app/components/Content';

type PageEmptyContentProps = {
  mainDemoCode: string;
};

export default function PageEmptyContent(props: PageEmptyContentProps) {
  return (
    <Content toc={PageEmptyTocConstants}>
      <PageEmptyArticle />
      <PageEmptyMain code={props.mainDemoCode} />
      <PageEmptyAnatomy />
      <PageEmptyVariant />
      <PageEmptyButtons />
      <PageEmptyPress />
      <PageEmptyAnimation />
      <PageEmptyDisabled />
      <PageEmptyAs />
      <PageEmptyStyling />
      <PageEmptyA11y />
      <PageEmptyApi />
    </Content>
  );
}
