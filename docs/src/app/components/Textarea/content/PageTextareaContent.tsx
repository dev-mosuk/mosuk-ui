'use client';

import { PageTextareaTocConstants } from '@/app/components/Textarea/constants/PageTextareaToc.constant';
import PageTextareaAnatomy from '@/app/components/Textarea/design/PageTextareaAnatomy';
import PageTextareaAnimation from '@/app/components/Textarea/design/PageTextareaAnimation';
import PageTextareaApi from '@/app/components/Textarea/design/PageTextareaApi';
import PageTextareaArticle from '@/app/components/Textarea/design/PageTextareaArticle';
import PageTextareaAs from '@/app/components/Textarea/design/PageTextareaAs';
import PageTextareaAutoSize from '@/app/components/Textarea/design/PageTextareaAutoSize';
import PageTextareaDisabled from '@/app/components/Textarea/design/PageTextareaDisabled';
import PageTextareaMain from '@/app/components/Textarea/design/PageTextareaMain';
import PageTextareaPress from '@/app/components/Textarea/design/PageTextareaPress';
import PageTextareaRows from '@/app/components/Textarea/design/PageTextareaRows';
import PageTextareaSize from '@/app/components/Textarea/design/PageTextareaSize';
import PageTextareaVariant from '@/app/components/Textarea/design/PageTextareaVariant';
import PageTextareaStyling from '@/app/components/Textarea/design/PageTextareaStyling';
import PageTextareaA11y from '@/app/components/Textarea/design/PageTextareaA11y';
import { Content } from '@/shared/app/components/Content';

type PageTextareaContentProps = {
  mainDemoCode: string;
};

export default function PageTextareaContent(props: PageTextareaContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageTextareaTocConstants}>
      <PageTextareaArticle />
      <PageTextareaMain code={props.mainDemoCode} />
      <PageTextareaAnatomy />
      <PageTextareaVariant />
      <PageTextareaSize />
      <PageTextareaRows />
      <PageTextareaSize />
      <PageTextareaPress />
      <PageTextareaAnimation />
      <PageTextareaDisabled />
      <PageTextareaAs />
      <PageTextareaStyling />

      <PageTextareaA11y />

      <PageTextareaApi />
    </Content>
  );
}
