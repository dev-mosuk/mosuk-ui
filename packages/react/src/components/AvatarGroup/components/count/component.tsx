import { Avatar } from '@/components/Avatar';
import type { AvatarGroupCountProps } from '@/components/AvatarGroup/components/count/component.interface';
import styles from '@/components/AvatarGroup/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function AvatarGroupCount({
  size,
  variant,
  className,
  children,
}: AvatarGroupCountProps) {
  return (
    <Avatar
      size={size}
      variant={variant}
      className={classNames(
        'mosuk-avatar-group-count',
        styles.count,
        className,
      )}
    >
      <Avatar.Fallback>{children}</Avatar.Fallback>
    </Avatar>
  );
}
