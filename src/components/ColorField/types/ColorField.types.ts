import type { ColorFieldGroupVariant } from '@/components/ColorField/enums/ColorField.enums';
import type { HTMLAttributes, ReactNode } from 'react';
import type { ColorFieldProps as RacColorFieldProps } from 'react-aria-components/ColorField';
import type { GroupProps as RacGroupProps } from 'react-aria-components/Group';
import type { InputProps as RacInputProps } from 'react-aria-components/Input';

type ColorFieldOwnProps = {
  isFullWidth?: boolean;
};

export type ColorFieldProps = ColorFieldOwnProps &
  Omit<RacColorFieldProps, 'className'> & {
    className?: RacColorFieldProps['className'];
  };

type ColorFieldGroupOwnProps = {
  variant?: ColorFieldGroupVariant | `${ColorFieldGroupVariant}`;
  isFullWidth?: boolean;
};

export type ColorFieldGroupProps = ColorFieldGroupOwnProps &
  Omit<RacGroupProps, 'className'> & {
    className?: RacGroupProps['className'];
  };

export type ColorFieldGroupInputProps = Omit<RacInputProps, 'className'> & {
  className?: RacInputProps['className'];
};

export type ColorFieldGroupPrefixProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type ColorFieldGroupSuffixProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};
