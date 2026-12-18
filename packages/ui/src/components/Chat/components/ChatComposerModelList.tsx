'use client';

import { ChatComposerModelGroup } from '@/components/Chat/components/ChatComposerModelGroup';
import { ChatComposerModelItem } from '@/components/Chat/components/ChatComposerModelItem';
import { CHAT_MODEL_EMPTY_LABEL } from '@/components/Chat/constants/Chat.constant';
import { useChatModel } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatComposerModelListProps = HTMLAttributes<HTMLDivElement>;
export function ChatComposerModelList({
  className,
  children,
  ...rest
}: ChatComposerModelListProps) {
  const { models, query } = useChatModel();
  const needle = query.trim().toLowerCase();
  const filtered = models.filter((model) => {
    if (!needle) {
      return true;
    }

    return `${model.name} ${model.provider ?? ''}`
      .toLowerCase()
      .includes(needle);
  });
  const groups = new Map<string, typeof filtered>();

  for (const model of filtered) {
    const key = model.provider ?? '';
    const list = groups.get(key) ?? [];
    list.push(model);
    groups.set(key, list);
  }

  return (
    <div {...rest} className={classNames(styles.modelList, className)}>
      {children ??
        (filtered.length === 0 ? (
          <div className={styles.modelEmpty}>{CHAT_MODEL_EMPTY_LABEL}</div>
        ) : (
          Array.from(groups.entries()).map(([provider, items]) => (
            <ChatComposerModelGroup
              key={provider || 'default'}
              title={provider}
            >
              {items.map((model) => (
                <ChatComposerModelItem key={model.id} model={model} />
              ))}
            </ChatComposerModelGroup>
          ))
        ))}
    </div>
  );
}
