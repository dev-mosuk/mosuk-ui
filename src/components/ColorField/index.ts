import { ColorField as Component } from '@/components/ColorField/components/ColorField';
import { ColorFieldGroup } from '@/components/ColorField/components/ColorFieldGroup';
import { ColorFieldGroupInput } from '@/components/ColorField/components/ColorFieldGroupInput';
import { ColorFieldGroupPrefix } from '@/components/ColorField/components/ColorFieldGroupPrefix';
import { ColorFieldGroupSuffix } from '@/components/ColorField/components/ColorFieldGroupSuffix';
import { ColorFieldGroupVariant } from '@/components/ColorField/enums/ColorField.enums';
import type {
  ColorFieldGroupInputProps,
  ColorFieldGroupPrefixProps,
  ColorFieldGroupProps,
  ColorFieldGroupSuffixProps,
  ColorFieldProps,
} from '@/components/ColorField/types/ColorField.types';

export const ColorField = Object.assign(Component, {
  Group: ColorFieldGroup,
  Input: ColorFieldGroupInput,
  Prefix: ColorFieldGroupPrefix,
  Suffix: ColorFieldGroupSuffix,
  ENUMS: {
    GroupVariant: ColorFieldGroupVariant,
  },
});

export namespace ColorField {
  export type Props = ColorFieldProps;

  export namespace Group {
    export type Props = ColorFieldGroupProps;
  }

  export namespace Input {
    export type Props = ColorFieldGroupInputProps;
  }

  export namespace Prefix {
    export type Props = ColorFieldGroupPrefixProps;
  }

  export namespace Suffix {
    export type Props = ColorFieldGroupSuffixProps;
  }
}
