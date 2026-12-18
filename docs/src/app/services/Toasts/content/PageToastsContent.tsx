'use client';

import { PageToastsTocConstants } from '@/app/services/Toasts/constants/PageToastsToc.constant';
import PageToastsApi from '@/app/services/Toasts/design/PageToastsApi';
import PageToastsArticle from '@/app/services/Toasts/design/PageToastsArticle';
import PageToastsMain from '@/app/services/Toasts/design/PageToastsMain';
import PageToastsOptions from '@/app/services/Toasts/design/PageToastsOptions';
import PageToastsSetup from '@/app/services/Toasts/design/PageToastsSetup';
import PageToastsTypes from '@/app/services/Toasts/design/PageToastsTypes';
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
