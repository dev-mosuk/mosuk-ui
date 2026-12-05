'use client';

import { ChatApprovalCustomInputProps } from '@/components/chat/.partials/components/approval-custom-input/component.interface';
import { CHAT_APPROVAL_CUSTOM_PLACEHOLDER } from '@/components/chat/.partials/constants/component.constants';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalCustomInput({
  className,
  ...rest
}: ChatApprovalCustomInputProps) {
  const { custom, setCustom } = useChatApproval();

  return (
    <textarea
      {...rest}
      value={custom}
      rows={2}
      placeholder={rest.placeholder ?? CHAT_APPROVAL_CUSTOM_PLACEHOLDER}
      onChange={(event) => setCustom(event.target.value)}
      className={classNames(styles.approvalCustom, className)}
    />
  );
}
