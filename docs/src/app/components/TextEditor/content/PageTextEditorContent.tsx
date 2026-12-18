'use client';

import { PageTextEditorTocConstants } from '@/app/components/TextEditor/constants/PageTextEditorToc.constant';
import PageTextEditorAnatomy from '@/app/components/TextEditor/design/PageTextEditorAnatomy';
import PageTextEditorApi from '@/app/components/TextEditor/design/PageTextEditorApi';
import PageTextEditorArticle from '@/app/components/TextEditor/design/PageTextEditorArticle';
import PageTextEditorCommands from '@/app/components/TextEditor/design/PageTextEditorCommands';
import PageTextEditorDisabled from '@/app/components/TextEditor/design/PageTextEditorDisabled';
import PageTextEditorMain from '@/app/components/TextEditor/design/PageTextEditorMain';
import PageTextEditorPlaceholder from '@/app/components/TextEditor/design/PageTextEditorPlaceholder';
import PageTextEditorVariant from '@/app/components/TextEditor/design/PageTextEditorVariant';
import { Content } from '@/shared/app/components/Content';

type PageTextEditorContentProps = {
  mainDemoCode: string;
};

export default function PageTextEditorContent(props: PageTextEditorContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageTextEditorTocConstants}>
      <PageTextEditorArticle />
      <PageTextEditorMain code={props.mainDemoCode} />
      <PageTextEditorAnatomy />
      <PageTextEditorVariant />
      <PageTextEditorDisabled />
      <PageTextEditorPlaceholder />
      <PageTextEditorCommands />
      <PageTextEditorApi />
    </Content>
  );
}
