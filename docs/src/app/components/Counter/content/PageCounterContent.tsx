'use client';

import { PageCounterTocConstants } from '@/app/components/Counter/constants/PageCounterToc.constant';
import PageCounterAnatomy from '@/app/components/Counter/design/PageCounterAnatomy';
import PageCounterAnimation from '@/app/components/Counter/design/PageCounterAnimation';
import PageCounterA11y from '@/app/components/Counter/design/PageCounterA11y';
import PageCounterStyling from '@/app/components/Counter/design/PageCounterStyling';
import PageCounterApi from '@/app/components/Counter/design/PageCounterApi';
import PageCounterArticle from '@/app/components/Counter/design/PageCounterArticle';
import PageCounterAs from '@/app/components/Counter/design/PageCounterAs';
import PageCounterMain from '@/app/components/Counter/design/PageCounterMain';
import { Content } from '@/shared/app/components/Content';

type PageCounterContentProps = {
  mainDemoCode: string;
};

export default function PageCounterContent(props: PageCounterContentProps) {
  return (
    <Content toc={PageCounterTocConstants}>
      <PageCounterArticle />
      <PageCounterMain code={props.mainDemoCode} />
      <PageCounterAnatomy />
      <PageCounterAnimation />
      <PageCounterAs />
      <PageCounterStyling />
      <PageCounterA11y />
      <PageCounterApi />
    </Content>
  );
}
