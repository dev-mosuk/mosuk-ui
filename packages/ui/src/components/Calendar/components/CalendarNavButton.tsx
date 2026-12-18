'use client';
import { Button } from '@/components/Button';
import type { ButtonProps as RacButtonProps } from 'react-aria-components/Button';
import { CALENDAR_NAV_BUTTON_DEFAULT_SIZE } from '@/components/Calendar/constants/Calendar.constant';
import styles from '@/components/Calendar/styles/styles.module.css';
import { calendarClassName } from '@/components/Calendar/utilities/calendar.util';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import { Button as RacButton } from 'react-aria-components/Button';

export type CalendarNavButtonProps = Omit<RacButtonProps, 'slot' | 'render'> & {
  slot?: 'previous' | 'next';
  size?: Button.Props['size'];
  variant?: Button.Props['variant'];
};

export function CalendarNavButton({
  children,
  className,
  slot,
  size = CALENDAR_NAV_BUTTON_DEFAULT_SIZE,
  variant = Button.ENUMS.Variant.Ghost,
  ...rest
}: CalendarNavButtonProps) {
  const icon =
    slot === 'previous' ? (
      <ChevronLeft className={styles.navIcon} />
    ) : (
      <ChevronRight className={styles.navIcon} />
    );

  return (
    <RacButton
      {...rest}
      slot={slot}
      className={calendarClassName(
        className,
        'mosuk-calendar-nav-button',
        styles.navButton,
      )}
      render={(props) => {
        const {
          disabled,
          className: racClassName,
          children: racChildren,
          ...domProps
        } = props;

        return (
          <Button
            {...domProps}
            format={Button.ENUMS.Format.Icon}
            size={size}
            variant={variant}
            press={Button.ENUMS.Press.None}
            isDisabled={disabled}
            className={racClassName}
          >
            {racChildren}
          </Button>
        );
      }}
    >
      {children || icon}
    </RacButton>
  );
}
