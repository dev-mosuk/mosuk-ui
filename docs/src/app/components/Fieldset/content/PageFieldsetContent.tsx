'use client';

import { PageFieldsetTocConstants } from '@/app/components/Fieldset/constants/PageFieldsetToc.constant';
import PageFieldsetAnatomy from '@/app/components/Fieldset/design/PageFieldsetAnatomy';
import PageFieldsetApi from '@/app/components/Fieldset/design/PageFieldsetApi';
import PageFieldsetArticle from '@/app/components/Fieldset/design/PageFieldsetArticle';
import PageFieldsetHint from '@/app/components/Fieldset/design/PageFieldsetHint';
import PageFieldsetMain from '@/app/components/Fieldset/design/PageFieldsetMain';
import PageFieldsetStyling from '@/app/components/Fieldset/design/PageFieldsetStyling';
import PageFieldsetA11y from '@/app/components/Fieldset/design/PageFieldsetA11y';
import { Content } from '@/shared/app/components/Content';

type PageFieldsetContentProps = {
  mainDemoCode: string;
};

export default function PageFieldsetContent(props: PageFieldsetContentProps) {
  return (
    <Content toc={PageFieldsetTocConstants}>
      <PageFieldsetArticle />
      <PageFieldsetMain code={props.mainDemoCode} />
      <PageFieldsetAnatomy />
      <PageFieldsetHint />
      <PageFieldsetStyling />

      <PageFieldsetA11y />

      <PageFieldsetApi />
    </Content>
  );
}
