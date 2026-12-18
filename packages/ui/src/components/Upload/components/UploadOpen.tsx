'use client';
import { UploadContext } from '@/components/Upload/contexts/Upload.context';
import styles from '@/components/Upload/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType, useContext } from 'react';
import { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type UploadOpenProps<C = 'label'> = {
  as?: C;
  ref?: Ref<any>;
  htmlFor?: string;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'htmlFor' | 'className' | 'children'>;

export function UploadOpen<C = 'label'>({ as, ...rest }: UploadOpenProps<C>) {
  const Component = (as || 'label') as ElementType;

  const context = useContext(UploadContext);

  if (!context) {
    throw new Error('Upload.Open must be used within an Upload component.');
  }

  const { id } = context;
  const labelFor = rest?.htmlFor ?? (id || undefined);

  return (
    <Component
      {...rest}
      htmlFor={labelFor}
      className={classNames('mosuk-upload-open', styles.open, rest?.className)}
    >
      {rest?.children}
    </Component>
  );
}
