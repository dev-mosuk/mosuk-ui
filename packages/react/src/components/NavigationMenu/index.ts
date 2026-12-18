import { NavigationMenuArrow } from '@/components/NavigationMenu/components/NavigationMenuArrow';
import { NavigationMenuArrowProps } from '@/components/NavigationMenu/components/NavigationMenuArrow';
import { NavigationMenuBackdrop } from '@/components/NavigationMenu/components/NavigationMenuBackdrop';
import { NavigationMenuBackdropProps } from '@/components/NavigationMenu/components/NavigationMenuBackdrop';
import { NavigationMenu as Component } from '@/components/NavigationMenu/components/NavigationMenu';
import { NavigationMenuProps as ComponentProps } from '@/components/NavigationMenu/components/NavigationMenu';
import { NavigationMenuContent } from '@/components/NavigationMenu/components/NavigationMenuContent';
import { NavigationMenuContentProps } from '@/components/NavigationMenu/components/NavigationMenuContent';
import { NavigationMenuIcon } from '@/components/NavigationMenu/components/NavigationMenuIcon';
import { NavigationMenuIconProps } from '@/components/NavigationMenu/components/NavigationMenuIcon';
import { NavigationMenuItem } from '@/components/NavigationMenu/components/NavigationMenuItem';
import { NavigationMenuItemProps } from '@/components/NavigationMenu/components/NavigationMenuItem';
import { NavigationMenuLink } from '@/components/NavigationMenu/components/NavigationMenuLink';
import { NavigationMenuLinkProps } from '@/components/NavigationMenu/components/NavigationMenuLink';
import { NavigationMenuList } from '@/components/NavigationMenu/components/NavigationMenuList';
import { NavigationMenuListProps } from '@/components/NavigationMenu/components/NavigationMenuList';
import { NavigationMenuOpen } from '@/components/NavigationMenu/components/NavigationMenuOpen';
import { NavigationMenuOpenProps } from '@/components/NavigationMenu/components/NavigationMenuOpen';
import { NavigationMenuOverviewPopup } from '@/components/NavigationMenu/components/NavigationMenuOverviewPopup';
import { NavigationMenuOverviewPopupProps } from '@/components/NavigationMenu/components/NavigationMenuOverviewPopup';
import { NavigationMenuOverview } from '@/components/NavigationMenu/components/NavigationMenuOverview';
import { NavigationMenuOverviewProps } from '@/components/NavigationMenu/components/NavigationMenuOverview';
import { NavigationMenuViewport } from '@/components/NavigationMenu/components/NavigationMenuViewport';
import { NavigationMenuViewportProps } from '@/components/NavigationMenu/components/NavigationMenuViewport';
import { NavigationMenuVariant } from '@/components/NavigationMenu/enums/NavigationMenu.enums';

export const NavigationMenu = Object.assign(Component, {
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Open: NavigationMenuOpen,
  Icon: NavigationMenuIcon,
  Content: NavigationMenuContent,
  Link: NavigationMenuLink,
  Overview: Object.assign(NavigationMenuOverview, {
    Popup: NavigationMenuOverviewPopup,
  }),
  Viewport: NavigationMenuViewport,
  Arrow: NavigationMenuArrow,
  Backdrop: NavigationMenuBackdrop,
  ENUMS: {
    Variant: NavigationMenuVariant,
  },
});

export namespace NavigationMenu {
  export type Props = ComponentProps;

  export namespace List {
    export type Props<C = 'ul'> =
      NavigationMenuListProps<C>;
  }

  export namespace Item {
    export type Props<C = 'li'> =
      NavigationMenuItemProps<C>;
  }

  export namespace Open {
    export type Props<C = 'button'> =
      NavigationMenuOpenProps<C>;
  }

  export namespace Icon {
    export type Props<C = 'span'> =
      NavigationMenuIconProps<C>;
  }

  export namespace Content {
    export type Props<C = 'div'> =
      NavigationMenuContentProps<C>;
  }

  export namespace Link {
    export type Props<C = 'a'> = NavigationMenuLinkProps<C>;
  }

  export namespace Overview {
    export type Props<C = 'div'> =
      NavigationMenuOverviewProps<C>;

    export namespace Popup {
      export type Props<C = 'nav'> =
        NavigationMenuOverviewPopupProps<C>;
    }
  }

  export namespace Viewport {
    export type Props<C = 'div'> =
      NavigationMenuViewportProps<C>;
  }

  export namespace Arrow {
    export type Props<C = 'div'> =
      NavigationMenuArrowProps<C>;
  }

  export namespace Backdrop {
    export type Props<C = 'div'> =
      NavigationMenuBackdropProps<C>;
  }
}
