import { ButtonGroup as Component } from '@/components/ButtonGroup/components/ButtonGroup';
import type { ButtonGroupProps } from '@/components/ButtonGroup/components/ButtonGroup';
import { ButtonGroupSeparator } from '@/components/ButtonGroup/components/ButtonGroupSeparator';
import type { ButtonGroupSeparatorProps } from '@/components/ButtonGroup/components/ButtonGroupSeparator';
import { ButtonGroupOrientation } from '@/components/ButtonGroup/enums/ButtonGroup.enums';

export const ButtonGroup = Object.assign(Component, {
  Separator: ButtonGroupSeparator,
  ENUMS: {
    Orientation: ButtonGroupOrientation,
  },
});

export namespace ButtonGroup {
  export type Props = ButtonGroupProps;

  export namespace Separator {
    export type Props = ButtonGroupSeparatorProps;
  }
}