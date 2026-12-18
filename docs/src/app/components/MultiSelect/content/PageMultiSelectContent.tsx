'use client';

import { PageMultiSelectTocConstants } from '@/app/components/MultiSelect/constants/PageMultiSelectToc.constant';
import PageMultiSelectAnatomy from '@/app/components/MultiSelect/design/PageMultiSelectAnatomy';
import PageMultiSelectA11y from '@/app/components/MultiSelect/design/PageMultiSelectA11y';
import PageMultiSelectApi from '@/app/components/MultiSelect/design/PageMultiSelectApi';
import PageMultiSelectStyling from '@/app/components/MultiSelect/design/PageMultiSelectStyling';
import PageMultiSelectArticle from '@/app/components/MultiSelect/design/PageMultiSelectArticle';
import PageMultiSelectChips from '@/app/components/MultiSelect/design/PageMultiSelectChips';
import PageMultiSelectControlled from '@/app/components/MultiSelect/design/PageMultiSelectControlled';
import PageMultiSelectDisabled from '@/app/components/MultiSelect/design/PageMultiSelectDisabled';
import PageMultiSelectDisabledOptions from '@/app/components/MultiSelect/design/PageMultiSelectDisabledOptions';
import PageMultiSelectMain from '@/app/components/MultiSelect/design/PageMultiSelectMain';
import PageMultiSelectSize from '@/app/components/MultiSelect/design/PageMultiSelectSize';
import PageMultiSelectVariant from '@/app/components/MultiSelect/design/PageMultiSelectVariant';
import { Content } from '@/shared/app/components/Content';

type PageMultiSelectContentProps = {
  mainDemoCode: string;
};

export default function PageMultiSelectContent(props: PageMultiSelectContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageMultiSelectTocConstants}>
      <PageMultiSelectArticle />
      <PageMultiSelectMain code={props.mainDemoCode} />
      <PageMultiSelectAnatomy />
      <PageMultiSelectVariant />
      <PageMultiSelectSize />
      <PageMultiSelectChips />
      <PageMultiSelectDisabled />
      <PageMultiSelectDisabledOptions />
      <PageMultiSelectControlled />
      <PageMultiSelectStyling />
      <PageMultiSelectA11y />
      <PageMultiSelectApi />
    </Content>
  );
}
