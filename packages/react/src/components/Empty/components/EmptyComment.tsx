import styles from '@/components/Empty/styles/styles.module.css';
import { Typography } from '@/components/Typography';
import type { TypographyProps } from '@/components/Typography/components/Typography';
import classNames from 'classnames';
import React from 'react';

export type EmptyCommentProps<C = 'p'> = TypographyProps<C>;

export function EmptyComment<C = 'p'>({ ...rest }: EmptyCommentProps<C>) {
  return (
    <Typography
      {...rest}
      type={rest.type ?? Typography.ENUMS.Type.P3}
      align={rest.align ?? Typography.ENUMS.Align.Center}
      variant={rest.variant ?? Typography.ENUMS.Variant.Tertiary}
      className={classNames(
        'mosuk-empty-comment',
        styles.comment,
        rest?.className,
      )}
    >
      {rest?.children}
    </Typography>
  );
}

