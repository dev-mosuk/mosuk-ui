'use client';

import { CHAT_MODEL_EFFORT_LABEL } from '@/components/Chat/constants/Chat.constant';
import { Button } from '@/components/Button';
import { useChatModel } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatComposerModelEffortProps = HTMLAttributes<HTMLDivElement>;
export function ChatComposerModelEffortControl({
  className,
  children,
  ...rest
}: ChatComposerModelEffortProps) {
  const { efforts, effort, setEffort } = useChatModel();

  if (efforts.length < 2) {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.modelEffort, className)}>
      <div className={styles.modelEffortLabel}>{CHAT_MODEL_EFFORT_LABEL}</div>
      {children ?? (
        <div className={styles.modelEffortRow}>
          {efforts.map((item) => (
            <Button
              key={item.id}
              type='button'
              size={7}
              variant={
                effort === item.id
                  ? Button.ENUMS.Variant.Primary
                  : Button.ENUMS.Variant.Secondary
              }
              data-tone={item.tone}
              aria-pressed={effort === item.id}
              onClick={() => setEffort(item.id)}
            >
              {item.name}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
