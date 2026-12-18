'use client';

import { PageHintTocConstants } from '@/app/components/Hint/constants/PageHintToc.constant';
import PageHintAnatomy from '@/app/components/Hint/design/PageHintAnatomy';
import PageHintAnimation from '@/app/components/Hint/design/PageHintAnimation';
import PageHintApi from '@/app/components/Hint/design/PageHintApi';
import PageHintArticle from '@/app/components/Hint/design/PageHintArticle';
import PageHintAs from '@/app/components/Hint/design/PageHintAs';
import PageHintColor from '@/app/components/Hint/design/PageHintColor';
import PageHintMain from '@/app/components/Hint/design/PageHintMain';
import PageHintPress from '@/app/components/Hint/design/PageHintPress';
import PageHintStyling from '@/app/components/Hint/design/PageHintStyling';
import PageHintA11y from '@/app/components/Hint/design/PageHintA11y';
import { Content } from '@/shared/app/components/Content';

type PageHintContentProps = {
  mainDemoCode: string;
};

export default function PageHintContent(props: PageHintContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageHintTocConstants}>
      <PageHintArticle />
      <PageHintMain code={props.mainDemoCode} />
      <PageHintAnatomy />
      <PageHintColor />
      <PageHintAnimation />
      <PageHintPress />
      <PageHintAs />
      <PageHintStyling />

      <PageHintA11y />

      <PageHintApi />
    </Content>
  );
}
