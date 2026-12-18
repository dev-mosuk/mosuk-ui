'use client';

import { PageToastsTocConstants } from '@/app/hooks/Toasts/constants/PageToastsToc.constant';
import PageToastsApi from '@/app/hooks/Toasts/design/PageToastsApi';
import PageToastsArticle from '@/app/hooks/Toasts/design/PageToastsArticle';
import PageToastsMain from '@/app/hooks/Toasts/design/PageToastsMain';
import PageToastsOptions from '@/app/hooks/Toasts/design/PageToastsOptions';
import PageToastsSetup from '@/app/hooks/Toasts/design/PageToastsSetup';
import PageToastsTypes from '@/app/hooks/Toasts/design/PageToastsTypes';
import { Content } from '@/shared/app/components/Content';

type PageToastsContentProps = {
  mainDemoCode: string;
};

export default function PageToastsContent(props: PageToastsContentProps) {
  return (
    <Content toc={PageToastsTocConstants}>
      <PageToastsArticle />
      <PageToastsMain code={props.mainDemoCode} />
      <PageToastsTypes />
      <PageToastsOptions />
      <PageToastsSetup />
      <PageToastsApi />
    </Content>
  );
}
