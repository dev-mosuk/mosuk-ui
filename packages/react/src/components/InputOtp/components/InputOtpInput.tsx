import { Input } from '@/components/Input';
import { OTPField } from '@base-ui/react/otp-field';
import classNames from 'classnames';
import React from 'react';

export type InputOtpInputProps = Input.Props<'input'>;

export function InputOtpInput({
  isDisabled,
  isReadOnly,
  isRequired,
  className,
  ...rest
}: InputOtpInputProps) {
  return (
    <OTPField.Input
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={isRequired}
      render={
        <Input
          {...rest}
          isDisabled={isDisabled}
          isReadOnly={isReadOnly}
          isRequired={isRequired}
          className={classNames('mosuk-input-otp-input', className)}
        />
      }
    />
  );
}
