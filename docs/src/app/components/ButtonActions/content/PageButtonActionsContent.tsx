'use client';

import { PageButtonActionsTocConstants } from '@/app/components/ButtonActions/constants/PageButtonActionsToc.constant';
import PageButtonActionsAlign from '@/app/components/ButtonActions/design/PageButtonActionsAlign';
import PageButtonActionsAnatomy from '@/app/components/ButtonActions/design/PageButtonActionsAnatomy';
import PageButtonActionsApi from '@/app/components/ButtonActions/design/PageButtonActionsApi';
import PageButtonActionsArticle from '@/app/components/ButtonActions/design/PageButtonActionsArticle';
import PageButtonActionsA11y from '@/app/components/ButtonActions/design/PageButtonActionsA11y';
import PageButtonActionsAs from '@/app/components/ButtonActions/design/PageButtonActionsAs';
import PageButtonActionsStyling from '@/app/components/ButtonActions/design/PageButtonActionsStyling';
import PageButtonActionsDisabled from '@/app/components/ButtonActions/design/PageButtonActionsDisabled';
import PageButtonActionsMain from '@/app/components/ButtonActions/design/PageButtonActionsMain';
import PageButtonActionsOrientation from '@/app/components/ButtonActions/design/PageButtonActionsOrientation';
import { Content } from '@/shared/app/components/Content';

type PageButtonActionsContentProps = {
  mainDemoCode: string;
};

export default function PageButtonActionsContent(props: PageButtonActionsContentProps) {
  return (
    <Content toc={PageButtonActionsTocConstants}>
      <PageButtonActionsArticle />
      <PageButtonActionsMain code={props.mainDemoCode} />
      <PageButtonActionsAnatomy />
      <PageButtonActionsOrientation />
      <PageButtonActionsAlign />
      <PageButtonActionsDisabled />
      <PageButtonActionsAs />
      <PageButtonActionsStyling />
      <PageButtonActionsA11y />
      <PageButtonActionsApi />
    </Content>
  );
}
