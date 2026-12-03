'use client';

import { TabsProps } from '@/components/tabs/.partials/components/component.interface';
import {
  TABS_DEFAULT_ORIENTATION,
  TABS_DEFAULT_VARIANT,
} from '@/components/tabs/.partials/constants/component.constants';
import { useTabs } from '@/components/tabs/.partials/hooks/hook';
import { TabsProvider } from '@/components/tabs/.partials/providers/provider';
import styles from '@/components/tabs/.partials/styles/styles.module.css';
import { Tabs as BaseUiTabs } from '@base-ui/react/tabs';
import classNames from 'classnames';
import React, {
  createElement,
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
  type ElementType,
} from 'react';

function TabsValueSync() {
  const { value, slideToValue } = useTabs();

  useEffect(() => {
    slideToValue(value);
  }, [value, slideToValue]);

  return null;
}

export function Tabs<C = 'div'>({
  as,
  size,
  variant = TABS_DEFAULT_VARIANT,
  orientation = TABS_DEFAULT_ORIENTATION,
  activateOnFocus,
  loopFocus,
  value: valueProp,
  defaultValue,
  onChange,
  className,
  style,
  ref,
  children,
  ...rest
}: TabsProps<C>) {
  const isControlled = valueProp !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? null,
  );
  const value = isControlled ? valueProp : uncontrolledValue;

  const setValue = useCallback(
    (next: any) => {
      if (!isControlled) {
        setUncontrolledValue(next);
      }
      onChange?.(next);
    },
    [isControlled, onChange],
  );

  const rootRender = as ? createElement(as as ElementType) : undefined;

  return (
    <TabsProvider
      size={size}
      orientation={orientation}
      variant={variant}
      value={value}
      setValue={setValue}
      activateOnFocus={activateOnFocus}
      loopFocus={loopFocus}
    >
      <BaseUiTabs.Root
        {...rest}
        ref={ref}
        value={value}
        orientation={orientation}
        onValueChange={setValue}
        render={rootRender}
        data-orientation={orientation}
        data-variant={variant}
        data-size={size != null ? size : undefined}
        style={
          {
            ...(size != null ? { '--button-size-prop': size } : null),
            ...style,
          } as CSSProperties
        }
        className={classNames(
          'mosuk-tabs',
          'group/tabs',
          styles.tabs,
          className,
        )}
      >
        <TabsValueSync />
        {children}
      </BaseUiTabs.Root>
    </TabsProvider>
  );
}
