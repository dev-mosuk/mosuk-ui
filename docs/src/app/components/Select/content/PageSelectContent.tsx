'use client';

import { PageSelectTocConstants } from '@/app/components/Select/constants/PageSelectToc.constant';
import PageSelectAnatomy from '@/app/components/Select/design/PageSelectAnatomy';
import PageSelectA11y from '@/app/components/Select/design/PageSelectA11y';
import PageSelectApi from '@/app/components/Select/design/PageSelectApi';
import PageSelectStyling from '@/app/components/Select/design/PageSelectStyling';
import PageSelectArticle from '@/app/components/Select/design/PageSelectArticle';
import PageSelectControlled from '@/app/components/Select/design/PageSelectControlled';
import PageSelectDisabled from '@/app/components/Select/design/PageSelectDisabled';
import PageSelectDisabledOptions from '@/app/components/Select/design/PageSelectDisabledOptions';
import PageSelectEmpty from '@/app/components/Select/design/PageSelectEmpty';
import PageSelectMain from '@/app/components/Select/design/PageSelectMain';
import PageSelectMultiple from '@/app/components/Select/design/PageSelectMultiple';
import PageSelectSearch from '@/app/components/Select/design/PageSelectSearch';
import PageSelectSize from '@/app/components/Select/design/PageSelectSize';
import PageSelectVariant from '@/app/components/Select/design/PageSelectVariant';
import { Content } from '@/shared/app/components/Content';

type PageSelectContentProps = {
  mainDemoCode: string;
};

export default function PageSelectContent(props: PageSelectContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageSelectTocConstants}>
      <PageSelectArticle />
      <PageSelectMain code={props.mainDemoCode} />
      <PageSelectAnatomy />
      <PageSelectVariant />
      <PageSelectSize />
      <PageSelectSearch />
      <PageSelectMultiple />
      <PageSelectEmpty />
      <PageSelectDisabled />
      <PageSelectDisabledOptions />
      <PageSelectControlled />
      <PageSelectStyling />
      <PageSelectA11y />
      <PageSelectApi />
    </Content>
  );
}
