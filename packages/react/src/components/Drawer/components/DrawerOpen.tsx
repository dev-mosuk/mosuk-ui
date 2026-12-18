import { Drawer as BaseUiDrawer } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

export interface DrawerOpenProps extends BaseUiDrawer.Trigger.Props {}

export function DrawerOpen({ ...rest }: DrawerOpenProps) {
  return (
    <BaseUiDrawer.Trigger
      {...rest}
      className={classNames('mosuk-drawer-open', rest?.className)}
    >
      {rest?.children}
    </BaseUiDrawer.Trigger>
  );
}
