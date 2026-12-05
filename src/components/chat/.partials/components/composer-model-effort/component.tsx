'use client';

import { Button } from '@/components/button';
import { ChatComposerModelEffortProps } from '@/components/chat/.partials/components/composer-model-effort/component.interface';
import { CHAT_MODEL_EFFORT_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatModel } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
