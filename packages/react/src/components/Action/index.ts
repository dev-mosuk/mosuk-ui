import { Action as Component } from '@/components/Action/components/component';
import type { ActionProps } from '@/components/Action/components/component.interface';
import {
  ActionAnimation,
  ActionPress,
} from '@/components/Action/enums/component.enums';

export const Action = Object.assign(Component, {
  ENUMS: {
    Animation: ActionAnimation,
    Press: ActionPress,
  },
});

export namespace Action {
  export type Props<C = 'div'> = ActionProps<C>;
}
