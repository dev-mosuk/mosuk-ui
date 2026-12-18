'use client';

import { PageCheckboxTocConstants } from '@/app/components/Checkbox/constants/PageCheckboxToc.constant';
import PageCheckboxAnatomy from '@/app/components/Checkbox/design/PageCheckboxAnatomy';
import PageCheckboxAnimation from '@/app/components/Checkbox/design/PageCheckboxAnimation';
import PageCheckboxApi from '@/app/components/Checkbox/design/PageCheckboxApi';
import PageCheckboxArticle from '@/app/components/Checkbox/design/PageCheckboxArticle';
import PageCheckboxA11y from '@/app/components/Checkbox/design/PageCheckboxA11y';
import PageCheckboxControlled from '@/app/components/Checkbox/design/PageCheckboxControlled';
import PageCheckboxDisabled from '@/app/components/Checkbox/design/PageCheckboxDisabled';
import PageCheckboxStyling from '@/app/components/Checkbox/design/PageCheckboxStyling';
import PageCheckboxIndeterminate from '@/app/components/Checkbox/design/PageCheckboxIndeterminate';
import PageCheckboxMain from '@/app/components/Checkbox/design/PageCheckboxMain';
import PageCheckboxSize from '@/app/components/Checkbox/design/PageCheckboxSize';
import PageCheckboxVariant from '@/app/components/Checkbox/design/PageCheckboxVariant';
import { Content } from '@/shared/app/components/Content';

type PageCheckboxContentProps = {
  mainDemoCode: string;
};

export default function PageCheckboxContent(props: PageCheckboxContentProps) {
  return (
    <Content toc={PageCheckboxTocConstants}>
      <PageCheckboxArticle />
      <PageCheckboxMain code={props.mainDemoCode} />
      <PageCheckboxAnatomy />
      <PageCheckboxVariant />
      <PageCheckboxSize />
      <PageCheckboxAnimation />
      <PageCheckboxDisabled />
      <PageCheckboxIndeterminate />
      <PageCheckboxControlled />
      <PageCheckboxStyling />
      <PageCheckboxA11y />
      <PageCheckboxApi />
    </Content>
  );
}
