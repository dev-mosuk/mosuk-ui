'use client';

import { PageToastsTocConstants } from '@/app/providers/Toasts/constants/PageToastsToc.constant';
import PageToastsApi from '@/app/providers/Toasts/design/PageToastsApi';
import PageToastsArticle from '@/app/providers/Toasts/design/PageToastsArticle';
import PageToastsMain from '@/app/providers/Toasts/design/PageToastsMain';
import PageToastsSetup from '@/app/providers/Toasts/design/PageToastsSetup';
import { Content } from '@/shared/app/components/Content';

type PageToastsContentProps = {
  mainDemoCode: string;
};

export default function PageToastsContent(props: PageToastsContentProps) {
  return (
    <Content toc={PageToastsTocConstants}>
      <PageToastsArticle />
      <PageToastsMain code={props.mainDemoCode} />
      <PageToastsSetup />
      <PageToastsApi />
    </Content>
  );
}
