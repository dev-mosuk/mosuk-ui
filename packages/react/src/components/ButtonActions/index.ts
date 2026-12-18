import { ButtonActions as Component } from '@/components/ButtonActions/components/ButtonActions';
import type { ButtonActionsProps as ComponentProps } from '@/components/ButtonActions/components/ButtonActions';
import {
  ButtonActionsAlign,
  ButtonActionsOrientation,
} from '@/components/ButtonActions/enums/ButtonActions.enums';

export const ButtonActions = Object.assign(Component, {
  ENUMS: {
    Orientation: ButtonActionsOrientation,
    Align: ButtonActionsAlign,
  },
});

export namespace ButtonActions {
  export type Props<C = 'nav'> = ComponentProps<C>;
}