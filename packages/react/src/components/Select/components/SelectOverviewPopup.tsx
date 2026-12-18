'use client';

import { ListBox } from '@/components/list-box';
import { Popover } from '@/components/Popover';
import type { Popover as PopoverType } from '@/components/Popover';
import {
  SELECT_OVERVIEW_POPUP_DEFAULT_FINAL_FOCUS,
  SELECT_OVERVIEW_POPUP_DEFAULT_INITIAL_FOCUS,
} from '@/components/Select/constants/Select.constant';
import { SelectMode } from '@/components/Select/enums/Select.enums';
import { useSelect } from '@/components/Select/hooks/useSelect.hook';
import styles from '@/components/Select/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

export type SelectOverviewPopupProps = PopoverType.Overview.Popup.Props & {
  empty?: ReactNode;
};

function defaultFilter(textValue: string, query: string) {
  const normalized = query.trim().toLocaleLowerCase();

  if (!normalized) {
    return true;
  }

  return textValue.toLocaleLowerCase().includes(normalized);
}

export function SelectOverviewPopup({
  className,
  children,
  empty,
  initialFocus = SELECT_OVERVIEW_POPUP_DEFAULT_INITIAL_FOCUS,
  finalFocus = SELECT_OVERVIEW_POPUP_DEFAULT_FINAL_FOCUS,
  ...rest
}: SelectOverviewPopupProps) {
  const { mode, isMultiple, selected, onSelectChange, rememberItem, query } =
    useSelect();
  const listMode = isMultiple
    ? ListBox.ENUMS.Mode.Multiple
    : ListBox.ENUMS.Mode.Single;

  return (
    <Popover.Overview.Popup
      {...rest}
      initialFocus={initialFocus}
      finalFocus={finalFocus}
      className={classNames(
        'mosuk-select-overview-popup',
        styles.popup,
        className,
      )}
    >
      {Children.map(children, (child) =>
        bindListBoxChild(child, {
          listMode,
          selected,
          onSelectChange,
          rememberItem,
          query,
          empty,
          isSearch: mode === SelectMode.Search,
        }),
      )}
    </Popover.Overview.Popup>
  );
}

function bindListBoxChild(
  child: ReactNode,
  state: {
    listMode: NonNullable<ListBox.Props['mode']>;
    selected: string[];
    onSelectChange: (selected: string[]) => void;
    rememberItem: (item: { id: string; textValue: string }) => void;
    query: string;
    empty?: ReactNode;
    isSearch: boolean;
  },
) {
  if (!isValidElement(child) || child.type !== ListBox) {
    return child;
  }

  const list = child as ReactElement<ListBox.Props>;

  return cloneElement(list, {
    mode: list.props.mode ?? state.listMode,
    selected: list.props.selected ?? state.selected,
    onSelectChange: (next: string[]) => {
      list.props.onSelectChange?.(next);
      state.onSelectChange(next);
    },
    matches: state.isSearch
      ? (item) => {
          if (list.props.matches && !list.props.matches(item)) {
            return false;
          }

          return defaultFilter(item.textValue, state.query);
        }
      : list.props.matches,
    onItemRegister: (item) => {
      list.props.onItemRegister?.(item);
      state.rememberItem(item);
    },
    empty:
      state.empty === undefined ? (
        list.props.empty
      ) : (
        <div className={styles.empty}>{state.empty}</div>
      ),
  });
}