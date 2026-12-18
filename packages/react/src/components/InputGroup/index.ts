import { InputGroup as Component } from '@/components/InputGroup/components/InputGroup';
import type { InputGroupProps } from '@/components/InputGroup/components/InputGroup';
import { InputGroupPostfix } from '@/components/InputGroup/components/InputGroupPostfix';
import type { InputGroupPostfixProps } from '@/components/InputGroup/components/InputGroupPostfix';
import { InputGroupPrefix } from '@/components/InputGroup/components/InputGroupPrefix';
import type { InputGroupPrefixProps } from '@/components/InputGroup/components/InputGroupPrefix';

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
