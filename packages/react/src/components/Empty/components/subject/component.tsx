import type { EmptySubjectProps } from '@/components/Empty/components/subject/component.interface';
import styles from '@/components/Empty/styles/styles.module.css';
import { Typography } from '@/components/Typography';
import classNames from 'classnames';
import React from 'react';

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
