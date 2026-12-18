'use client';

import { PageDialogTocConstants } from '@/app/components/Dialog/constants/PageDialogToc.constant';
import PageDialogAnatomy from '@/app/components/Dialog/design/PageDialogAnatomy';
import PageDialogAccessibility from '@/app/components/Dialog/design/PageDialogAccessibility';
import PageDialogStyling from '@/app/components/Dialog/design/PageDialogStyling';
import PageDialogApi from '@/app/components/Dialog/design/PageDialogApi';
import PageDialogArticle from '@/app/components/Dialog/design/PageDialogArticle';
import PageDialogClose from '@/app/components/Dialog/design/PageDialogClose';
import PageDialogControlled from '@/app/components/Dialog/design/PageDialogControlled';
import PageDialogMain from '@/app/components/Dialog/design/PageDialogMain';
import PageDialogVariant from '@/app/components/Dialog/design/PageDialogVariant';
import { Content } from '@/shared/app/components/Content';

type PageDialogContentProps = {
  mainDemoCode: string;
};

export default function PageDialogContent(props: PageDialogContentProps) {
  return (
    <Content toc={PageDialogTocConstants}>
      <PageDialogArticle />
      <PageDialogMain code={props.mainDemoCode} />
      <PageDialogAnatomy />
      <PageDialogVariant />
      <PageDialogClose />
      <PageDialogControlled />
      <PageDialogStyling />
      <PageDialogAccessibility />
      <PageDialogApi />
    </Content>
  );
}
