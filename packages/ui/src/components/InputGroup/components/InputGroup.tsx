'use client';
import { InputGroupPostfix } from '@/components/InputGroup/components/InputGroupPostfix';
import { InputGroupPrefix } from '@/components/InputGroup/components/InputGroupPrefix';
import { InputGroupContext } from '@/components/InputGroup/contexts/InputGroup.context';
import styles from '@/components/InputGroup/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  useCallback,
  useMemo,
  useState,
} from 'react';
import type { Input } from '@/components/Input';
import type { HTMLAttributes, ReactNode } from 'react';

export type InputGroupProps = {
  variant?: Input.Props['variant'];
  size?: Input.Props['size'];
  isDisabled?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>;

type InheritProps = {
  size?: InputGroupProps['size'];
  variant?: InputGroupProps['variant'];
  isDisabled?: boolean;
  style?: CSSProperties;
};

function isInputGroupSlot(
  type: unknown,
): type is typeof InputGroupPrefix | typeof InputGroupPostfix {
  return type === InputGroupPrefix || type === InputGroupPostfix;
}

export function InputGroup({
  variant,
  size,
  isDisabled,
  className,
  children,
  style,
  ...rest
}: InputGroupProps) {
  const [prefixWidth, setPrefixWidthState] = useState(0);
  const [postfixWidth, setPostfixWidthState] = useState(0);

  const setPrefixWidth = useCallback((next: number) => {
    setPrefixWidthState(next);
  }, []);

  const setPostfixWidth = useCallback((next: number) => {
    setPostfixWidthState(next);
  }, []);

  const contextValue = useMemo(
    () => ({
      setPrefixWidth,
      setPostfixWidth,
    }),
    [setPrefixWidth, setPostfixWidth],
  );

  let resolvedSize = size;

  const wrappedChildren = Children.map(children, (child) => {
    if (!isValidElement(child) || isInputGroupSlot(child.type)) {
      return child;
    }

    const props = child.props as InheritProps;
    resolvedSize = props.size ?? size;

    return cloneElement(child as ReactElement<InheritProps>, {
      size: props.size ?? size,
      variant: props.variant ?? variant,
      isDisabled: props.isDisabled ?? isDisabled,
      style: {
        ...props.style,
        ...(prefixWidth > 0 ? { paddingInlineStart: prefixWidth } : null),
        ...(postfixWidth > 0 ? { paddingInlineEnd: postfixWidth } : null),
      },
    });
  });

  return (
    <InputGroupContext.Provider value={contextValue}>
      <div
        {...rest}
        role='group'
        data-variant={variant || undefined}
        style={
          {
            ...(resolvedSize != null
              ? { '--input-size-prop': resolvedSize }
              : null),
            '--input-group-prefix': `${prefixWidth}px`,
            '--input-group-postfix': `${postfixWidth}px`,
            ...style,
          } as CSSProperties
        }
        className={classNames(
          'mosuk-input-group',
          'group/input-group',
          styles.inputGroup,
          className,
        )}
      >
        {wrappedChildren}
      </div>
    </InputGroupContext.Provider>
  );
}
