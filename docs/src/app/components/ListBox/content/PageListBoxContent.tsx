'use client';

import { PageListBoxTocConstants } from '@/app/components/ListBox/constants/PageListBoxToc.constant';
import PageListBoxActive from '@/app/components/ListBox/design/PageListBoxActive';
import PageListBoxAnatomy from '@/app/components/ListBox/design/PageListBoxAnatomy';
import PageListBoxA11y from '@/app/components/ListBox/design/PageListBoxA11y';
import PageListBoxApi from '@/app/components/ListBox/design/PageListBoxApi';
import PageListBoxStyling from '@/app/components/ListBox/design/PageListBoxStyling';
import PageListBoxArticle from '@/app/components/ListBox/design/PageListBoxArticle';
import PageListBoxControlled from '@/app/components/ListBox/design/PageListBoxControlled';
import PageListBoxDisabled from '@/app/components/ListBox/design/PageListBoxDisabled';
import PageListBoxFilter from '@/app/components/ListBox/design/PageListBoxFilter';
import PageListBoxIndicator from '@/app/components/ListBox/design/PageListBoxIndicator';
import PageListBoxMain from '@/app/components/ListBox/design/PageListBoxMain';
import PageListBoxMultiple from '@/app/components/ListBox/design/PageListBoxMultiple';
import PageListBoxVariant from '@/app/components/ListBox/design/PageListBoxVariant';
import { Content } from '@/shared/app/components/Content';

type PageListBoxContentProps = {
  mainDemoCode: string;
};

export default function PageListBoxContent(props: PageListBoxContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageListBoxTocConstants}>
      <PageListBoxArticle />
      <PageListBoxMain code={props.mainDemoCode} />
      <PageListBoxAnatomy />
      <PageListBoxMultiple />
      <PageListBoxVariant />
      <PageListBoxDisabled />
      <PageListBoxActive />
      <PageListBoxControlled />
      <PageListBoxFilter />
      <PageListBoxIndicator />
      <PageListBoxStyling />
      <PageListBoxA11y />
      <PageListBoxApi />
    </Content>
  );
}
