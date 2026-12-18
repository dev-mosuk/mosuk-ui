'use client';

import { PagePopoverTocConstants } from '@/app/components/Popover/constants/PagePopoverToc.constant';
import PagePopoverAnatomy from '@/app/components/Popover/design/PagePopoverAnatomy';
import PagePopoverAccessibility from '@/app/components/Popover/design/PagePopoverAccessibility';
import PagePopoverStyling from '@/app/components/Popover/design/PagePopoverStyling';
import PagePopoverApi from '@/app/components/Popover/design/PagePopoverApi';
import PagePopoverArticle from '@/app/components/Popover/design/PagePopoverArticle';
import PagePopoverAs from '@/app/components/Popover/design/PagePopoverAs';
import PagePopoverClose from '@/app/components/Popover/design/PagePopoverClose';
import PagePopoverControlled from '@/app/components/Popover/design/PagePopoverControlled';
import PagePopoverInteractive from '@/app/components/Popover/design/PagePopoverInteractive';
import PagePopoverMain from '@/app/components/Popover/design/PagePopoverMain';
import PagePopoverPlacement from '@/app/components/Popover/design/PagePopoverPlacement';
import PagePopoverVariant from '@/app/components/Popover/design/PagePopoverVariant';
import { Content } from '@/shared/app/components/Content';

type PagePopoverContentProps = {
  mainDemoCode: string;
};

export default function PagePopoverContent(props: PagePopoverContentProps) {
  return (
    <Content toc={PagePopoverTocConstants}>
      <PagePopoverArticle />
      <PagePopoverMain code={props.mainDemoCode} />
      <PagePopoverAnatomy />
      <PagePopoverVariant />
      <PagePopoverAs />
      <PagePopoverInteractive />
      <PagePopoverPlacement />
      <PagePopoverClose />
      <PagePopoverControlled />
      <PagePopoverStyling />
      <PagePopoverAccessibility />
      <PagePopoverApi />
    </Content>
  );
}
