import { ButtonGroup as Component } from '@/components/ButtonGroup/components/component';
import type { ButtonGroupProps } from '@/components/ButtonGroup/components/component.interface';
import { ButtonGroupSeparator } from '@/components/ButtonGroup/components/separator/component';
import type { ButtonGroupSeparatorProps } from '@/components/ButtonGroup/components/separator/component.interface';
import { ButtonGroupOrientation } from '@/components/ButtonGroup/enums/component.enums';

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
