import { Fieldset as Component } from '@/components/Fieldset/components/Fieldset';
import type { FieldsetProps } from '@/components/Fieldset/components/Fieldset';
import { FieldsetFieldInput } from '@/components/Fieldset/components/FieldsetFieldInput';
import { FieldsetFieldInputProps } from '@/components/Fieldset/components/FieldsetFieldInput';
import { FieldsetFieldLabel } from '@/components/Fieldset/components/FieldsetFieldLabel';
import { FieldsetFieldLabelProps } from '@/components/Fieldset/components/FieldsetFieldLabel';
import { FieldsetField } from '@/components/Fieldset/components/FieldsetField';
import { FieldsetFieldProps } from '@/components/Fieldset/components/FieldsetField';
import { FieldsetHint } from '@/components/Fieldset/components/FieldsetHint';
import { FieldsetHintType } from '@/components/Fieldset/enums/Fieldset.enums';
import { FieldsetHintProps } from '@/components/Fieldset/components/FieldsetHint';

export const Fieldset = Object.assign(Component, {
  Field: Object.assign(FieldsetField, {
    Label: FieldsetFieldLabel,
    Input: FieldsetFieldInput,
  }),
  Hint: FieldsetHint,

  ENUMS: {
    Type: FieldsetHintType,
  },
});

export namespace Fieldset {
  export type Props = FieldsetProps;

  export namespace Field {
    export type Props = FieldsetFieldProps;

    export namespace Label {
      export type Props = FieldsetFieldLabelProps;
    }

    export namespace Input {
      export type Props = FieldsetFieldInputProps;
    }
  }

  export namespace Hint {
    export type Props = FieldsetHintProps;
  }

  export namespace ENUMS {
    export type Type = FieldsetHintType;
  }
}
