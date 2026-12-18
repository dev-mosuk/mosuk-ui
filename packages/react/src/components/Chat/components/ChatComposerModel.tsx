'use client';

import { ChatComposerModelDetail } from '@/components/Chat/components/ChatComposerModelDetail';
import { ChatComposerModelEffortControl } from '@/components/Chat/components/ChatComposerModelEffortControl';
import { ChatComposerModelList } from '@/components/Chat/components/ChatComposerModelList';
import { ChatComposerModelPopover } from '@/components/Chat/components/ChatComposerModelPopover';
import { ChatComposerModelSearch } from '@/components/Chat/components/ChatComposerModelSearch';
import { ChatComposerModelTrigger } from '@/components/Chat/components/ChatComposerModelTrigger';
import { ChatModelContext } from '@/components/Chat/contexts/ChatModel.context';
import styles from '@/components/Chat/styles/styles.module.css';
import { Popover } from '@/components/Popover';
import classNames from 'classnames';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export type ChatComposerModelEffortTone = 'max' | 'ultra';

export interface ChatComposerModelEffort {
  id: string;
  name: string;
  tone?: ChatComposerModelEffortTone;
}

export interface ChatComposerModel {
  id: string;
  name: string;
  provider?: string;
  description?: string;
  isDisabled?: boolean;
  efforts?: ChatComposerModelEffort[];
  defaultEffort?: string;
}

export interface ChatComposerModelProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onChange' | 'defaultValue'
> {
  models: ChatComposerModel[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  effort?: string;
  defaultEffort?: string;
  onEffortChange?: (effort: string) => void;
  children?: ReactNode;
}
function firstEnabled(models: ChatComposerModel[]): ChatComposerModel | null {
  return models.find((model) => !model.isDisabled) ?? models[0] ?? null;
}

function effortFor(
  model: ChatComposerModel | null,
  remembered?: string,
): string | null {
  if (!model) {
    return null;
  }

  return remembered ?? model.defaultEffort ?? model.efforts?.[0]?.id ?? null;
}

export function ChatComposerModel({
  models,
  value: valueProp,
  defaultValue,
  onChange,
  effort: effortProp,
  defaultEffort,
  onEffortChange,
  className,
  children,
  ...rest
}: ChatComposerModelProps) {
  const memoryRef = useRef<Record<string, string>>({});
  const initial = firstEnabled(models);
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? initial?.id ?? null,
  );
  const [uncontrolledEffort, setUncontrolledEffort] = useState<string | null>(
    defaultEffort ?? effortFor(initial),
  );
  const [query, setQuery] = useState('');
  const value = valueProp ?? uncontrolledValue;
  const selected = models.find((model) => model.id === value) ?? null;
  const effort =
    effortProp ??
    uncontrolledEffort ??
    effortFor(selected, value ? memoryRef.current[value] : undefined);
  const efforts = selected?.efforts ?? [];

  const select = useCallback(
    (id: string) => {
      const next = models.find((model) => model.id === id);

      if (!next || next.isDisabled) {
        return;
      }

      if (value && effort) {
        memoryRef.current[value] = effort;
      }

      const nextEffort = effortFor(next, memoryRef.current[id]);

      if (valueProp === undefined) {
        setUncontrolledValue(id);
      }

      onChange?.(id);

      if (effortProp === undefined) {
        setUncontrolledEffort(nextEffort);
      }

      if (nextEffort) {
        onEffortChange?.(nextEffort);
      }
    },
    [effort, effortProp, models, onChange, onEffortChange, value, valueProp],
  );

  const setEffort = useCallback(
    (id: string) => {
      if (value) {
        memoryRef.current[value] = id;
      }

      if (effortProp === undefined) {
        setUncontrolledEffort(id);
      }

      onEffortChange?.(id);
    },
    [effortProp, onEffortChange, value],
  );

  const contextValue = useMemo(
    () => ({
      models,
      query,
      setQuery,
      value,
      select,
      effort,
      setEffort,
      selected,
      efforts,
    }),
    [effort, efforts, models, query, select, selected, setEffort, value],
  );

  return (
    <ChatModelContext.Provider value={contextValue}>
      <Popover>
        <div
          {...rest}
          className={classNames('mosuk-chat-model', styles.model, className)}
        >
          {children ?? (
            <>
              <ChatComposerModelTrigger />
              <ChatComposerModelPopover>
                <ChatComposerModelSearch />
                <ChatComposerModelList />
                <ChatComposerModelEffortControl />
                <ChatComposerModelDetail />
              </ChatComposerModelPopover>
            </>
          )}
        </div>
      </Popover>
    </ChatModelContext.Provider>
  );
}
