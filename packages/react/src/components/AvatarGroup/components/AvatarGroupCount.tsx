import { Avatar } from '@/components/Avatar';
import styles from '@/components/AvatarGroup/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { AvatarProps } from '@/components/Avatar/components/Avatar';
import type { ReactNode } from 'react';

export type AvatarGroupCountProps = {
  size?: AvatarProps['size'];
  variant?: AvatarProps['variant'];
  className?: string;
  children?: ReactNode;
};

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

