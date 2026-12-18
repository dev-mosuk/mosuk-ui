'use client';

import { PageButtonGroupTocConstants } from '@/app/components/ButtonGroup/constants/PageButtonGroupToc.constant';
import PageButtonGroupAnatomy from '@/app/components/ButtonGroup/design/PageButtonGroupAnatomy';
import PageButtonGroupApi from '@/app/components/ButtonGroup/design/PageButtonGroupApi';
import PageButtonGroupArticle from '@/app/components/ButtonGroup/design/PageButtonGroupArticle';
import PageButtonGroupDisabled from '@/app/components/ButtonGroup/design/PageButtonGroupDisabled';
import PageButtonGroupGroup from '@/app/components/ButtonGroup/design/PageButtonGroupGroup';
import PageButtonGroupMain from '@/app/components/ButtonGroup/design/PageButtonGroupMain';
import PageButtonGroupOrientation from '@/app/components/ButtonGroup/design/PageButtonGroupOrientation';
import PageButtonGroupA11y from '@/app/components/ButtonGroup/design/PageButtonGroupA11y';
import PageButtonGroupSeparator from '@/app/components/ButtonGroup/design/PageButtonGroupSeparator';
import PageButtonGroupStyling from '@/app/components/ButtonGroup/design/PageButtonGroupStyling';
import PageButtonGroupSize from '@/app/components/ButtonGroup/design/PageButtonGroupSize';
import PageButtonGroupVariant from '@/app/components/ButtonGroup/design/PageButtonGroupVariant';
import { Content } from '@/shared/app/components/Content';

type PageButtonGroupContentProps = {
  mainDemoCode: string;
};

export default function PageButtonGroupContent(props: PageButtonGroupContentProps) {
  return (
    <Content toc={PageButtonGroupTocConstants}>
      <PageButtonGroupArticle />
      <PageButtonGroupMain code={props.mainDemoCode} />
      <PageButtonGroupAnatomy />
      <PageButtonGroupVariant />
      <PageButtonGroupSize />
      <PageButtonGroupOrientation />
      <PageButtonGroupGroup />
      <PageButtonGroupDisabled />
      <PageButtonGroupSeparator />
      <PageButtonGroupStyling />
      <PageButtonGroupA11y />
      <PageButtonGroupApi />
    </Content>
  );
}
