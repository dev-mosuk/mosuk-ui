'use client';

import { PageButtonTocConstants } from '@/app/components/Button/constants/PageButtonToc.constant';
import PageButtonAnatomy from '@/app/components/Button/design/PageButtonAnatomy';
import PageButtonAnimation from '@/app/components/Button/design/PageButtonAnimation';
import PageButtonApi from '@/app/components/Button/design/PageButtonApi';
import PageButtonArticle from '@/app/components/Button/design/PageButtonArticle';
import PageButtonA11y from '@/app/components/Button/design/PageButtonA11y';
import PageButtonAs from '@/app/components/Button/design/PageButtonAs';
import PageButtonStyling from '@/app/components/Button/design/PageButtonStyling';
import PageButtonDisabled from '@/app/components/Button/design/PageButtonDisabled';
import PageButtonFormat from '@/app/components/Button/design/PageButtonFormat';
import PageButtonMain from '@/app/components/Button/design/PageButtonMain';
import PageButtonPress from '@/app/components/Button/design/PageButtonPress';
import PageButtonRecipes from '@/app/components/Button/design/PageButtonRecipes';
import PageButtonSize from '@/app/components/Button/design/PageButtonSize';
import PageButtonVariant from '@/app/components/Button/design/PageButtonVariant';
import { Content } from '@/shared/app/components/Content';

type PageButtonContentProps = {
  mainDemoCode: string;
};

export default function PageButtonContent(props: PageButtonContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageButtonTocConstants}>
      <PageButtonArticle />
      <PageButtonMain code={props.mainDemoCode} />
      <PageButtonAnatomy />
      <PageButtonVariant />
      <PageButtonSize />
      <PageButtonFormat />
      <PageButtonPress />
      <PageButtonAnimation />
      <PageButtonDisabled />
      <PageButtonAs />
      <PageButtonStyling />
      <PageButtonA11y />
      <PageButtonApi />
      <PageButtonRecipes />
    </Content>
  );
}
