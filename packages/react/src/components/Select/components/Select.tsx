'use client';

import {
  SELECT_DEFAULT_IS_MULTIPLE,
  SELECT_DEFAULT_MODE,
  SELECT_DEFAULT_OPEN,
  SELECT_DEFAULT_QUERY,
  SELECT_DEFAULT_SELECTED,
} from '@/components/Select/constants/Select.constant';
import { SelectMode } from '@/components/Select/enums/Select.enums';
import { SelectContext } from '@/components/Select/contexts/Select.context';
import { Popover } from '@/components/Popover';
import React, { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';

type SelectOwnProps = {
  mode?: SelectMode | `${SelectMode}`;
  keepMounted?: boolean;
  container?: Popover.Props['container'];
  placeholder?: string;
  selected?: string[];
  defaultSelected?: string[];
  query?: string;
  defaultQuery?: string;
  defaultOpen?: boolean;
  isOpen?: boolean;
  isDisabled?: boolean;
  isMultiple?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onSelectChange?: (selected: string[]) => void;
  onQueryChange?: (query: string) => void;
  children?: ReactNode;
};

export type SelectProps = SelectOwnProps;

export function Select({
  mode = SELECT_DEFAULT_MODE,
  keepMounted,
  container,
  placeholder,
  selected: selectedProp,
  defaultSelected = SELECT_DEFAULT_SELECTED,
  query: queryProp,
  defaultQuery = SELECT_DEFAULT_QUERY,
  defaultOpen = SELECT_DEFAULT_OPEN,
  isOpen: isOpenProp,
  isDisabled,
  isMultiple = SELECT_DEFAULT_IS_MULTIPLE,
  onOpenChange,
  onSelectChange,
  onQueryChange,
  children,
}: SelectProps) {
  const resolvedMode =
    mode === SelectMode.Search ? SelectMode.Search : SelectMode.Select;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [uncontrolledSelected, setUncontrolledSelected] =
    useState(defaultSelected);
  const [uncontrolledQuery, setUncontrolledQuery] = useState(defaultQuery);
  const [labels, setLabels] = useState<Record<string, string>>({});
  const isOpenControlled = isOpenProp !== undefined;
  const isSelectedControlled = selectedProp !== undefined;
  const isQueryControlled = queryProp !== undefined;
  const isOpen = isOpenControlled ? Boolean(isOpenProp) : uncontrolledOpen;
  const selected = isSelectedControlled
    ? (selectedProp ?? [])
    : uncontrolledSelected;
  const query = isQueryControlled ? (queryProp ?? '') : uncontrolledQuery;
  const ignoreTriggerCloseRef = useRef(false);

  const commitQuery = useCallback(
    (next: string) => {
      if (!isQueryControlled) {
        setUncontrolledQuery(next);
      }

      onQueryChange?.(next);
    },
    [isQueryControlled, onQueryChange],
  );

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!isOpenControlled) {
        setUncontrolledOpen(next);
      }

      onOpenChange?.(next);

      if (!next && resolvedMode === SelectMode.Search) {
        commitQuery('');
      }
    },
    [commitQuery, isOpenControlled, onOpenChange, resolvedMode],
  );

  const close = useCallback(() => {
    handleOpenChange(false);
  }, [handleOpenChange]);

  const commitSelected = useCallback(
    (next: string[]) => {
      if (!isSelectedControlled) {
        setUncontrolledSelected(next);
      }

      onSelectChange?.(next);

      if (!isMultiple) {
        handleOpenChange(false);
      }
    },
    [handleOpenChange, isMultiple, isSelectedControlled, onSelectChange],
  );

  const clear = useCallback(() => {
    commitSelected([]);
  }, [commitSelected]);

  const noteFieldPress = useCallback(() => {
    ignoreTriggerCloseRef.current = true;
  }, []);

  const rememberItem = useCallback(
    (item: { id: string; textValue: string }) => {
      setLabels((current) => {
        if (current[item.id] === item.textValue) {
          return current;
        }

        return {
          ...current,
          [item.id]: item.textValue,
        };
      });
    },
    [],
  );

  const contextValue = useMemo(
    () => ({
      isOpen,
      onOpenChange: handleOpenChange,
      close,
      isDisabled,
      noteFieldPress,
      mode: resolvedMode,
      isMultiple,
      selected,
      onSelectChange: commitSelected,
      placeholder,
      query,
      onQueryChange: commitQuery,
      labels,
      rememberItem,
      clear,
    }),
    [
      isOpen,
      handleOpenChange,
      close,
      isDisabled,
      noteFieldPress,
      resolvedMode,
      isMultiple,
      selected,
      commitSelected,
      placeholder,
      query,
      commitQuery,
      labels,
      rememberItem,
      clear,
    ],
  );

  return (
    <SelectContext.Provider value={contextValue}>
      <Popover
        isOpen={isOpen}
        keepMounted={keepMounted}
        container={container}
        onOpenChange={(next) => {
          if (isDisabled) {
            return;
          }

          if (!next && ignoreTriggerCloseRef.current) {
            ignoreTriggerCloseRef.current = false;

            return;
          }

          handleOpenChange(next);
        }}
      >
        {children}
      </Popover>
    </SelectContext.Provider>
  );
}