import { ContextMenu as Component } from '@/components/ContextMenu/components/ContextMenu';
import type { ContextMenuProps as ComponentProps } from '@/components/ContextMenu/components/ContextMenu';
import { ContextMenuOpen } from '@/components/ContextMenu/components/ContextMenuOpen';
import type { ContextMenuOpenProps } from '@/components/ContextMenu/components/ContextMenuOpen';
import { ContextMenuOverviewPopup } from '@/components/ContextMenu/components/ContextMenuOverviewPopup';
import type { ContextMenuOverviewPopupProps } from '@/components/ContextMenu/components/ContextMenuOverviewPopup';
import { ContextMenuOverview } from '@/components/ContextMenu/components/ContextMenuOverview';
import type { ContextMenuOverviewProps } from '@/components/ContextMenu/components/ContextMenuOverview';
import { ContextMenuSeparator } from '@/components/ContextMenu/components/ContextMenuSeparator';
import type { ContextMenuSeparatorProps } from '@/components/ContextMenu/components/ContextMenuSeparator';
import { ContextMenuVariant } from '@/components/ContextMenu/enums/ContextMenu.enums';

export const ContextMenu = Object.assign(Component, {
  Open: ContextMenuOpen,
  Overview: Object.assign(ContextMenuOverview, {
    Popup: ContextMenuOverviewPopup,
  }),
  Separator: ContextMenuSeparator,
  ENUMS: {
    Variant: ContextMenuVariant,
  },
});

export namespace ContextMenu {
  export type Props = ComponentProps;

  export namespace Open {
    export type Props<C = 'div'> = ContextMenuOpenProps<C>;
  }

  export namespace Overview {
    export type Props<C = 'div'> = ContextMenuOverviewProps<C>;

    export namespace Popup {
      export type Props<C = 'div'> = ContextMenuOverviewPopupProps<C>;
    }
  }

  export namespace Separator {
    export type Props<C = 'div'> = ContextMenuSeparatorProps<C>;
  }
}