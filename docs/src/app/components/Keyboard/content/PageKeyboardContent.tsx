'use client';

import { PageKeyboardTocConstants } from '@/app/components/Keyboard/constants/PageKeyboardToc.constant';
import PageKeyboardAnatomy from '@/app/components/Keyboard/design/PageKeyboardAnatomy';
import PageKeyboardA11y from '@/app/components/Keyboard/design/PageKeyboardA11y';
import PageKeyboardStyling from '@/app/components/Keyboard/design/PageKeyboardStyling';
import PageKeyboardApi from '@/app/components/Keyboard/design/PageKeyboardApi';
import PageKeyboardArticle from '@/app/components/Keyboard/design/PageKeyboardArticle';
import PageKeyboardAs from '@/app/components/Keyboard/design/PageKeyboardAs';
import PageKeyboardKey from '@/app/components/Keyboard/design/PageKeyboardKey';
import PageKeyboardMain from '@/app/components/Keyboard/design/PageKeyboardMain';
import PageKeyboardSymbol from '@/app/components/Keyboard/design/PageKeyboardSymbol';
import PageKeyboardVariant from '@/app/components/Keyboard/design/PageKeyboardVariant';
import { Content } from '@/shared/app/components/Content';

type PageKeyboardContentProps = {
  mainDemoCode: string;
};

export default function PageKeyboardContent(props: PageKeyboardContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageKeyboardTocConstants}>
      <PageKeyboardArticle />
      <PageKeyboardMain code={props.mainDemoCode} />
      <PageKeyboardAnatomy />
      <PageKeyboardVariant />
      <PageKeyboardSymbol />
      <PageKeyboardKey />
      <PageKeyboardAs />
      <PageKeyboardStyling />
      <PageKeyboardA11y />
      <PageKeyboardApi />
    </Content>
  );
}
