'use client';

import { PageSwitchTocConstants } from '@/app/components/Switch/constants/PageSwitchToc.constant';
import PageSwitchAnatomy from '@/app/components/Switch/design/PageSwitchAnatomy';
import PageSwitchA11y from '@/app/components/Switch/design/PageSwitchA11y';
import PageSwitchApi from '@/app/components/Switch/design/PageSwitchApi';
import PageSwitchStyling from '@/app/components/Switch/design/PageSwitchStyling';
import PageSwitchArticle from '@/app/components/Switch/design/PageSwitchArticle';
import PageSwitchControlled from '@/app/components/Switch/design/PageSwitchControlled';
import PageSwitchDescription from '@/app/components/Switch/design/PageSwitchDescription';
import PageSwitchDisabled from '@/app/components/Switch/design/PageSwitchDisabled';
import PageSwitchGroup from '@/app/components/Switch/design/PageSwitchGroup';
import PageSwitchIcons from '@/app/components/Switch/design/PageSwitchIcons';
import PageSwitchMain from '@/app/components/Switch/design/PageSwitchMain';
import PageSwitchSize from '@/app/components/Switch/design/PageSwitchSize';
import PageSwitchVariant from '@/app/components/Switch/design/PageSwitchVariant';
import { Content } from '@/shared/app/components/Content';

type PageSwitchContentProps = {
  mainDemoCode: string;
};

export default function PageSwitchContent(props: PageSwitchContentProps) {
  return (
    <Content toc={PageSwitchTocConstants}>
      <PageSwitchArticle />
      <PageSwitchMain code={props.mainDemoCode} />
      <PageSwitchAnatomy />
      <PageSwitchVariant />
      <PageSwitchSize />
      <PageSwitchIcons />
      <PageSwitchDisabled />
      <PageSwitchDescription />
      <PageSwitchControlled />
      <PageSwitchGroup />
      <PageSwitchStyling />
      <PageSwitchA11y />
      <PageSwitchApi />
    </Content>
  );
}
