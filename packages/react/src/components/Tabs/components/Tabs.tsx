'use client';

import type {
  TabsOrientation,
  TabsVariant,
} from '@/components/Tabs/enums/Tabs.enums';
import {
  TABS_DEFAULT_ORIENTATION,
  TABS_DEFAULT_VARIANT,
} from '@/components/Tabs/constants/Tabs.constant';
import { useTabs } from '@/components/Tabs/hooks/useTabs.hook';
import { TabsProvider } from '@/components/Tabs/providers/Tabs.provider';
import styles from '@/components/Tabs/styles/styles.module.css';
import { Tabs as BaseUiTabs } from '@base-ui/react/tabs';
import classNames from 'classnames';
import type { PropsOf } from '@/types/props-of';
import React, {
  createElement,
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

export type TabsProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: TabsVariant | `${TabsVariant}`;
  orientation?: TabsOrientation | `${TabsOrientation}`;
  activateOnFocus?: boolean;
  loopFocus?: boolean;
  value?: any | null;
  defaultValue?: any | null;
  onChange?: (value: any) => void;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  | 'as'
  | 'ref'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'orientation'
  | 'size'
  | 'variant'
  | 'activateOnFocus'
  | 'loopFocus'
  | 'className'
  | 'style'
  | 'children'
>;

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