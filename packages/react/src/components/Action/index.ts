import { Action as Component } from '@/components/Action/components/Action';
import type { ActionProps } from '@/components/Action/components/Action';
import {
  ActionAnimation,
  ActionPress,
} from '@/components/Action/enums/Action.enums';

export const Action = Object.assign(Component, {
  ENUMS: {
    Animation: ActionAnimation,
    Press: ActionPress,
  },
});

export namespace Action {
  export type Props<C = 'div'> = ActionProps<C>;
}