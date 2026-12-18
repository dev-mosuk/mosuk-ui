'use client';

import { PageInputGroupTocConstants } from '@/app/components/InputGroup/constants/PageInputGroupToc.constant';
import PageInputGroupAnatomy from '@/app/components/InputGroup/design/PageInputGroupAnatomy';
import PageInputGroupApi from '@/app/components/InputGroup/design/PageInputGroupApi';
import PageInputGroupArticle from '@/app/components/InputGroup/design/PageInputGroupArticle';
import PageInputGroupAs from '@/app/components/InputGroup/design/PageInputGroupAs';
import PageInputGroupDisabled from '@/app/components/InputGroup/design/PageInputGroupDisabled';
import PageInputGroupMain from '@/app/components/InputGroup/design/PageInputGroupMain';
import PageInputGroupPostfix from '@/app/components/InputGroup/design/PageInputGroupPostfix';
import PageInputGroupPrefix from '@/app/components/InputGroup/design/PageInputGroupPrefix';
import PageInputGroupSize from '@/app/components/InputGroup/design/PageInputGroupSize';
import PageInputGroupVariant from '@/app/components/InputGroup/design/PageInputGroupVariant';
import PageInputGroupStyling from '@/app/components/InputGroup/design/PageInputGroupStyling';
import PageInputGroupA11y from '@/app/components/InputGroup/design/PageInputGroupA11y';
import { Content } from '@/shared/app/components/Content';

type PageInputGroupContentProps = {
  mainDemoCode: string;
};

export default function PageInputGroupContent(props: PageInputGroupContentProps) {
  return (
    <Content toc={PageInputGroupTocConstants}>
      <PageInputGroupArticle />
      <PageInputGroupMain code={props.mainDemoCode} />
      <PageInputGroupAnatomy />
      <PageInputGroupVariant />
      <PageInputGroupSize />
      <PageInputGroupPrefix />
      <PageInputGroupPostfix />
      <PageInputGroupDisabled />
      <PageInputGroupAs />
      <PageInputGroupStyling />

      <PageInputGroupA11y />

      <PageInputGroupApi />
    </Content>
  );
}
