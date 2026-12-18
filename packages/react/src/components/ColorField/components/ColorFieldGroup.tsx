'use client';

import { COLOR_FIELD_GROUP_DEFAULT_VARIANT } from '@/components/ColorField/constants/ColorField.constant';
import { ColorFieldGroupContext } from '@/components/ColorField/contexts/ColorField.context';
import styles from '@/components/ColorField/styles/styles.module.css';
import type { ColorFieldGroupProps } from '@/components/ColorField/types/ColorField.types';
import classNames from 'classnames';
import React, { useMemo } from 'react';
import { Group as RacGroup } from 'react-aria-components/Group';

export function ColorFieldGroup({
  children,
  className,
  variant = COLOR_FIELD_GROUP_DEFAULT_VARIANT,
  isFullWidth,
  ...rest
}: ColorFieldGroupProps) {
  const contextValue = useMemo(() => ({}), []);

  return (
    <ColorFieldGroupContext.Provider value={contextValue}>
      <RacGroup
        {...rest}
        data-variant={variant}
        data-full-width={isFullWidth ? 'true' : undefined}
        className={classNames(styles.group, className)}
      >
        {children}
      </RacGroup>
    </ColorFieldGroupContext.Provider>
  );
}
