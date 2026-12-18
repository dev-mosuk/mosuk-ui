'use client';

import { Button } from '@/components/Button';
import { TEXT_EDITOR_TOOLBAR_BUTTON_SIZE } from '@/components/TextEditor/constants/TextEditor.toolbar.constant';
import styles from '@/components/TextEditor/styles/styles.module.css';
import { Tooltip } from '@/components/Tooltip';
import classNames from 'classnames';
import React, { type ReactNode } from 'react';

export type TextEditorToolbarIconButtonProps = {
  tooltip?: ReactNode;
  ariaLabel: string;
  isDisabled: boolean;
  isActive?: boolean;
  className?: string;
  onClick: () => void;
  children: ReactNode;
};

export function TextEditorToolbarIconButton({
  tooltip,
  ariaLabel,
  isDisabled,
  isActive,
  className,
  onClick,
  children,
}: TextEditorToolbarIconButtonProps) {
  const buttonProps = {
    type: 'button' as const,
    size: TEXT_EDITOR_TOOLBAR_BUTTON_SIZE,
    format: Button.ENUMS.Format.Icon,
    variant: Button.ENUMS.Variant.Ghost,
    press: Button.ENUMS.Press.None,
    isDisabled,
    isActive,
    'aria-label': ariaLabel,
    'aria-pressed': isActive,
    className: classNames(styles.toolbarButton, className),
    onClick,
  };

  if (tooltip == null) {
    return <Button {...buttonProps}>{children}</Button>;
  }

  return (
    <Tooltip>
      <Tooltip.Open {...buttonProps} as={Button}>
        {children}
      </Tooltip.Open>
      <Tooltip.Content>{tooltip}</Tooltip.Content>
    </Tooltip>
  );
}
