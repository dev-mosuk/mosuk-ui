import { BreadcrumbsButton } from '@/components/Breadcrumbs/components/BreadcrumbsButton';
import type { BreadcrumbsButtonProps } from '@/components/Breadcrumbs/components/BreadcrumbsButton';
import { Breadcrumbs as BaseBreadcrumbs } from '@/components/Breadcrumbs/components/Breadcrumbs';
import type { BreadcrumbsProps } from '@/components/Breadcrumbs/components/Breadcrumbs';
import { BreadcrumbsIcon } from '@/components/Breadcrumbs/components/BreadcrumbsIcon';
import type { BreadcrumbsIconProps } from '@/components/Breadcrumbs/components/BreadcrumbsIcon';

export const Breadcrumbs = Object.assign(BaseBreadcrumbs, {
  Icon: BreadcrumbsIcon,
  Button: BreadcrumbsButton,
});

export namespace Breadcrumbs {
  export type Props = BreadcrumbsProps;

  export namespace Icon {
    export type Props<C = 'span'> = BreadcrumbsIconProps<C>;
  }

  export namespace Button {
    export type Props<C = 'span'> = BreadcrumbsButtonProps<C>;
  }
}