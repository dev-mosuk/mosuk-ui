import { InputOtpInput } from '@/components/InputOtp/components/InputOtpInput';
import { INPUT_OTP_DEFAULT_VARIANT } from '@/components/InputOtp/constants/InputOtp.constant';
import styles from '@/components/InputOtp/styles/styles.module.css';
import { OTPField } from '@base-ui/react/otp-field';
import classNames from 'classnames';
import React, {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  useId,
} from 'react';
import type { Input } from '@/components/Input';

type InputOtpOwnProps = {
  size?: Input.Props['size'];
  variant?: Input.Props['variant'];
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
};

export type InputOtpProps = InputOtpOwnProps &
  Omit<OTPField.Root.Props, 'disabled' | 'readOnly' | 'required' | 'size'>;

type InheritProps = {
  size?: InputOtpProps['size'];
  variant?: InputOtpProps['variant'];
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
};

export function InputOtp({
  size,
  variant = INPUT_OTP_DEFAULT_VARIANT,
  isDisabled,
  isReadOnly,
  isRequired,
  children,
  className,
  style,
  ...rest
}: InputOtpProps) {
  const id = rest?.id ?? useId();

  const wrappedChildren = Children.map(children, (child) => {
    if (!isValidElement(child) || child.type !== InputOtpInput) {
      return child;
    }

    const props = child.props as InheritProps;

    return cloneElement(child as ReactElement<InheritProps>, {
      ...(props.size == null && size != null ? { size } : null),
      ...(props.variant == null ? { variant } : null),
      ...(props.isDisabled == null ? { isDisabled } : null),
      ...(props.isReadOnly == null ? { isReadOnly } : null),
      ...(props.isRequired == null ? { isRequired } : null),
    });
  });

  return (
    <OTPField.Root
      {...rest}
      id={id}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={isRequired}
      style={
        {
          ...(size != null ? { '--input-otp-size-prop': size } : null),
          ...style,
        } as CSSProperties
      }
      className={classNames(
        'mosuk-input-otp',
        'group/input-otp',
        styles.root,
        styles.inputOtp,
        className,
      )}
    >
      {wrappedChildren}
    </OTPField.Root>
  );
}
