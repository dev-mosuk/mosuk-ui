'use client';

import { PageToastTocConstants } from '@/app/components/Toast/constants/PageToastToc.constant';
import PageToastAnatomy from '@/app/components/Toast/design/PageToastAnatomy';
import PageToastA11y from '@/app/components/Toast/design/PageToastA11y';
import PageToastApi from '@/app/components/Toast/design/PageToastApi';
import PageToastStyling from '@/app/components/Toast/design/PageToastStyling';
import PageToastArticle from '@/app/components/Toast/design/PageToastArticle';
import PageToastClose from '@/app/components/Toast/design/PageToastClose';
import PageToastMain from '@/app/components/Toast/design/PageToastMain';
import { Content } from '@/shared/app/components/Content';

type PageToastContentProps = {
  mainDemoCode: string;
};

export default function PageToastContent(props: PageToastContentProps) {
  return (
    <Content toc={PageToastTocConstants}>
      <PageToastArticle />
      <PageToastMain code={props.mainDemoCode} />
      <PageToastAnatomy />
      <PageToastClose />
      <PageToastStyling />
      <PageToastA11y />
      <PageToastApi />
    </Content>
  );
}
