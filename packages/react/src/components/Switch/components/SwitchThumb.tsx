import styles from '@/components/Switch/styles/styles.module.css';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import classNames from 'classnames';
import React from 'react';

export type SwitchThumbProps = BaseSwitch.Thumb.Props;

export function SwitchThumb({ className, children, ...rest }: SwitchThumbProps) {
  return (
    <BaseSwitch.Thumb
      {...rest}
      className={classNames(
        'mosuk-switch-thumb',
        styles.thumb,
        className,
      )}
    >
      {children}
    </BaseSwitch.Thumb>
  );
}
