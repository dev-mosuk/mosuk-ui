import { InputOtp as Component } from '@/components/InputOtp/components/InputOtp';
import type { InputOtpProps } from '@/components/InputOtp/components/InputOtp';
import { InputOtpInput } from '@/components/InputOtp/components/InputOtpInput';
import type { InputOtpInputProps } from '@/components/InputOtp/components/InputOtpInput';

export const InputOtp = Object.assign(Component, {
  Input: InputOtpInput,
});

export namespace InputOtp {
  export type Props = InputOtpProps;

  export namespace Input {
    export type Props = InputOtpInputProps;
  }
}
