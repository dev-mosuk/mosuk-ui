import { InputGroup as Component } from '@/components/InputGroup/components/component';
import type { InputGroupProps } from '@/components/InputGroup/components/component.interface';
import { InputGroupPostfix } from '@/components/InputGroup/components/postfix/component';
import type { InputGroupPostfixProps } from '@/components/InputGroup/components/postfix/component.interface';
import { InputGroupPrefix } from '@/components/InputGroup/components/prefix/component';
import type { InputGroupPrefixProps } from '@/components/InputGroup/components/prefix/component.interface';

export const InputGroup = Object.assign(Component, {
  Prefix: InputGroupPrefix,
  Postfix: InputGroupPostfix,
});

export namespace InputGroup {
  export type Props = InputGroupProps;

  export namespace Prefix {
    export type Props = InputGroupPrefixProps;
  }

  export namespace Postfix {
    export type Props = InputGroupPostfixProps;
  }
}
