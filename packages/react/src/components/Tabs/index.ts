import { Tabs as Component } from '@/components/Tabs/components/Tabs';
import type { TabsProps as ComponentProps } from '@/components/Tabs/components/Tabs';
import { TabsContentItem } from '@/components/Tabs/components/TabsContentItem';
import type { TabsContentItemProps } from '@/components/Tabs/components/TabsContentItem';
import { TabsContent } from '@/components/Tabs/components/TabsContent';
import type { TabsContentProps } from '@/components/Tabs/components/TabsContent';
import { TabsHeaderIndicator } from '@/components/Tabs/components/TabsHeaderIndicator';
import type { TabsHeaderIndicatorProps } from '@/components/Tabs/components/TabsHeaderIndicator';
import { TabsHeaderItem } from '@/components/Tabs/components/TabsHeaderItem';
import type { TabsHeaderItemProps } from '@/components/Tabs/components/TabsHeaderItem';
import { TabsHeaderSeparator } from '@/components/Tabs/components/TabsHeaderSeparator';
import type { TabsHeaderSeparatorProps } from '@/components/Tabs/components/TabsHeaderSeparator';
import { TabsHeader } from '@/components/Tabs/components/TabsHeader';
import type { TabsHeaderProps } from '@/components/Tabs/components/TabsHeader';
import {
  TabsContentVariant,
  TabsOrientation,
  TabsVariant,
} from '@/components/Tabs/enums/Tabs.enums';

export const Tabs = Object.assign(Component, {
  Header: Object.assign(TabsHeader, {
    Item: TabsHeaderItem,
    Indicator: TabsHeaderIndicator,
    Separator: TabsHeaderSeparator,
  }),
  Content: Object.assign(TabsContent, {
    Item: TabsContentItem,
    ENUMS: {
      Variant: TabsContentVariant,
    },
  }),
  ENUMS: {
    Orientation: TabsOrientation,
    Variant: TabsVariant,
  },
});

export namespace Tabs {
  export type Props<C = 'div'> = ComponentProps<C>;

  export namespace Header {
    export type Props<C = 'div'> = TabsHeaderProps<C>;

    export namespace Item {
      export type Props<C = 'button'> = TabsHeaderItemProps<C>;
    }

    export namespace Indicator {
      export type Props<C = 'figure'> = TabsHeaderIndicatorProps<C>;
    }

    export namespace Separator {
      export type Props = TabsHeaderSeparatorProps;
    }
  }

  export namespace Content {
    export type Props = TabsContentProps;

    export namespace Item {
      export type Props = TabsContentItemProps;
    }
  }
}