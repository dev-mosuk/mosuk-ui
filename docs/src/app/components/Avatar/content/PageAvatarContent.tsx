'use client';

import { PageAvatarTocConstants } from '@/app/components/Avatar/constants/PageAvatarToc.constant';
import PageAvatarAnatomy from '@/app/components/Avatar/design/PageAvatarAnatomy';
import PageAvatarAnimation from '@/app/components/Avatar/design/PageAvatarAnimation';
import PageAvatarA11y from '@/app/components/Avatar/design/PageAvatarA11y';
import PageAvatarStyling from '@/app/components/Avatar/design/PageAvatarStyling';
import PageAvatarApi from '@/app/components/Avatar/design/PageAvatarApi';
import PageAvatarArticle from '@/app/components/Avatar/design/PageAvatarArticle';
import PageAvatarAs from '@/app/components/Avatar/design/PageAvatarAs';
import PageAvatarDisabled from '@/app/components/Avatar/design/PageAvatarDisabled';
import PageAvatarFallback from '@/app/components/Avatar/design/PageAvatarFallback';
import PageAvatarMain from '@/app/components/Avatar/design/PageAvatarMain';
import PageAvatarPress from '@/app/components/Avatar/design/PageAvatarPress';
import PageAvatarSize from '@/app/components/Avatar/design/PageAvatarSize';
import PageAvatarVariant from '@/app/components/Avatar/design/PageAvatarVariant';
import { Content } from '@/shared/app/components/Content';

type PageAvatarContentProps = {
  mainDemoCode: string;
};

export default function PageAvatarContent(props: PageAvatarContentProps) {
  return (
    <Content toc={PageAvatarTocConstants}>
      <PageAvatarArticle />
      <PageAvatarMain code={props.mainDemoCode} />
      <PageAvatarAnatomy />
      <PageAvatarSize />
      <PageAvatarVariant />
      <PageAvatarFallback />
      <PageAvatarPress />
      <PageAvatarAnimation />
      <PageAvatarDisabled />
      <PageAvatarAs />
      <PageAvatarStyling />
      <PageAvatarA11y />
      <PageAvatarApi />
    </Content>
  );
}
