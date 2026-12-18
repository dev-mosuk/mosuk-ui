import styles from '@/components/Empty/styles/styles.module.css';
import { Typography } from '@/components/Typography';
import type { TypographyProps } from '@/components/Typography/components/Typography';
import classNames from 'classnames';
import React from 'react';

export type EmptySubjectProps<C = 'p'> = TypographyProps<C>;

export function EmptySubject<C = 'p'>({ ...rest }: EmptySubjectProps<C>) {
  return (
    <Typography
      {...rest}
      type={rest.type ?? Typography.ENUMS.Type.H5}
      align={rest.align ?? Typography.ENUMS.Align.Center}
      variant={rest.variant ?? Typography.ENUMS.Variant.Primary}
      className={classNames(
        'mosuk-empty-subject',
        styles.subject,
        rest?.className,
      )}
    >
      {rest?.children}
    </Typography>
  );
}

