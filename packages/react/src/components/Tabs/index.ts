import { Tabs as Component } from '@/components/Tabs/components/component';
import type { TabsProps as ComponentProps } from '@/components/Tabs/components/component.interface';
import { TabsContentItem } from '@/components/Tabs/components/content-item/component';
import type { TabsContentItemProps } from '@/components/Tabs/components/content-item/component.interface';
import { TabsContent } from '@/components/Tabs/components/content/component';
import type { TabsContentProps } from '@/components/Tabs/components/content/component.interface';
import { TabsHeaderIndicator } from '@/components/Tabs/components/header-indicator/component';
import type { TabsHeaderIndicatorProps } from '@/components/Tabs/components/header-indicator/component.interface';
import { TabsHeaderItem } from '@/components/Tabs/components/header-item/component';
import type { TabsHeaderItemProps } from '@/components/Tabs/components/header-item/component.interface';
import { TabsHeaderSeparator } from '@/components/Tabs/components/header-separator/component';
import type { TabsHeaderSeparatorProps } from '@/components/Tabs/components/header-separator/component.interface';
import { TabsHeader } from '@/components/Tabs/components/header/component';
import type { TabsHeaderProps } from '@/components/Tabs/components/header/component.interface';
import {
  TabsContentVariant,
  TabsOrientation,
  TabsVariant,
} from '@/components/Tabs/enums/component.enums';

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
