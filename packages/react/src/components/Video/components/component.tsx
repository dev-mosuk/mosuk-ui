import type { VideoProps } from '@/components/Video/components/component.interface';
import styles from '@/components/Video/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function Video({ className, children, ...rest }: VideoProps) {
  return (
    <video
      {...rest}
      className={classNames(
        'mosuk-video',
        'group/video',
        styles.video,
        className,
      )}
    >
      {children}
    </video>
  );
}
