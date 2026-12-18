import {
  TOGGLE_DEFAULT_ORIENTATION,
  TOGGLE_DEFAULT_VARIANT,
} from '@/components/Toggle/constants/Toggle.constant';
import type { ToggleVariant } from '@/components/Toggle/enums/Toggle.enums';
import { ToggleProvider } from '@/components/Toggle/providers/Toggle.provider';
import styles from '@/components/Toggle/styles/styles.module.css';
import { scrollToggleOptionIntoView } from '@/components/Toggle/utilities/scroll-toggle-option-into-view';
import type { PropsOf } from '@/types/props-of';
import { Tabs } from '@base-ui/react/tabs';
import classNames from 'classnames';
import React, {
  createElement,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
} from 'react';

export type ToggleOrientation = 'horizontal' | 'vertical';

export type ToggleProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: ToggleVariant | `${ToggleVariant}`;
  orientation?: ToggleOrientation;
  activateOnFocus?: boolean;
  loopFocus?: boolean;
  value?: any | null;
  defaultValue?: any | null;
  onChange?: (value: any) => void;
  className?: string;
  style?: CSSProperties;
  onClickCapture?: MouseEventHandler<any>;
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
  | 'onClickCapture'
  | 'children'
>;

function scrollActiveIntoView(
  list: HTMLElement | null,
  orientation: 'horizontal' | 'vertical',
  behavior: 'auto' | 'smooth',
) {
  if (!list) {
    return;
  }

  const active = list.querySelector(
    '.mosuk-toggle-button[data-active]',
  ) as HTMLElement | null;

  if (!active) {
    return;
  }

  scrollToggleOptionIntoView(list, active, orientation, behavior);
}

export function Toggle<C = 'div'>({
  as,
  size,
  variant = TOGGLE_DEFAULT_VARIANT,
  orientation = TOGGLE_DEFAULT_ORIENTATION,
  activateOnFocus,
  loopFocus,
  value,
  defaultValue,
  onChange,
  className,
  style,
  onClickCapture,
  ref,
  children,
  ...rest
}: ToggleProps<C>) {
  const listRef = useRef<HTMLElement | null>(null);
  const orientationRef = useRef(orientation);
  orientationRef.current = orientation;

  const setListRef = useCallback(
    (node: HTMLElement | null) => {
      listRef.current = node;

      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLElement | null>).current = node;
      }
    },
    [ref],
  );

  const handleValueChange = useCallback(
    (next: any) => {
      onChange?.(next);

      requestAnimationFrame(() => {
        scrollActiveIntoView(listRef.current, orientationRef.current, 'smooth');
      });
    },
    [onChange],
  );

  const handleClickCapture = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      onClickCapture?.(e);
      if (e.defaultPrevented || !listRef.current) {
        return;
      }

      const list = listRef.current;
      const overflowsHorizontally = list.scrollWidth > list.clientWidth;
      const overflowsVertically = list.scrollHeight > list.clientHeight;
      const overflows =
        orientation === 'vertical'
          ? overflowsVertically
          : overflowsHorizontally;

      if (!overflows) {
        return;
      }

      const optionEl = (e.target as HTMLElement)?.closest?.(
        '.mosuk-toggle-button',
      ) as HTMLElement | null;

      if (!optionEl || !list.contains(optionEl)) {
        return;
      }

      requestAnimationFrame(() => {
        scrollToggleOptionIntoView(list, optionEl, orientation, 'smooth');
      });
    },
    [onClickCapture, orientation],
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) {
      return;
    }

    const runPassiveScroll = () => {
      scrollActiveIntoView(list, orientationRef.current, 'auto');
    };

    const resizeObserver = new ResizeObserver(runPassiveScroll);
    resizeObserver.observe(list);

    const mutationObserver = new MutationObserver(runPassiveScroll);
    mutationObserver.observe(list, { childList: true, subtree: true });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      scrollActiveIntoView(listRef.current, orientation, 'smooth');
    });
  }, [value, orientation]);

  const listRender = as ? createElement(as as ElementType) : undefined;

  const rootDefaultValue =
    value !== undefined ? undefined : (defaultValue ?? null);

  return (
    <ToggleProvider size={size}>
      <Tabs.Root
        value={value}
        defaultValue={rootDefaultValue}
        orientation={orientation}
        onValueChange={handleValueChange}
        render={
          <Tabs.List
            {...rest}
            ref={setListRef}
            render={listRender}
            activateOnFocus={activateOnFocus}
            loopFocus={loopFocus}
            onClickCapture={handleClickCapture}
            data-size={size != null ? size : undefined}
            data-variant={variant}
            style={style}
            className={classNames(
              'mosuk-toggle',
              'group/toggle',
              styles.toggle,
              className,
            )}
          />
        }
      >
        {children}
      </Tabs.Root>
    </ToggleProvider>
  );
}
