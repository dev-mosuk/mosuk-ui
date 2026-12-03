import { Button } from '@/components/button';
import { ToggleButtonProps } from '@/components/toggle/.partials/components/button/component.interface';
import { useToggle } from '@/components/toggle/.partials/hooks/hook';
import styles from '@/components/toggle/.partials/styles/styles.module.css';
import { Tabs } from '@base-ui/react/tabs';
import classNames from 'classnames';
import React from 'react';

export function ToggleButton<C = 'button'>({
  value,
  isDisabled,
  className,
  ...rest
}: ToggleButtonProps<C>) {
  const { size: toggleSize } = useToggle();
  const nativeButton = !rest.as || rest.as === 'button';
  const size = toggleSize ?? rest.size;

  return (
    <Tabs.Tab
      value={value}
      disabled={isDisabled}
      nativeButton={nativeButton}
      data-value={value}
      className={classNames('mosuk-toggle-button', styles.button, className)}
      render={
        <Button
          {...(rest as Button.Props<C>)}
          as={(rest.as ?? 'button') as C}
          {...(size != null ? { size } : null)}
          variant={rest.variant ?? Button.ENUMS.Variant.Ghost}
          press={rest.press ?? Button.ENUMS.Press.None}
          isDisabled={isDisabled}
        />
      }
    />
  );
}
