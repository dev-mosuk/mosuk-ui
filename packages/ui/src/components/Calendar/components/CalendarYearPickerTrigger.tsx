'use client';
import { Button } from '@/components/Button';
import type { CalendarYearPickerTriggerContextProps } from '@/components/Calendar/contexts/CalendarYearPickerTrigger.context';
import type { ReactNode } from 'react';
import type { ButtonProps as RacButtonProps } from 'react-aria-components/Button';
import { CalendarYearPickerTriggerContext } from '@/components/Calendar/contexts/CalendarYearPickerTrigger.context';
import {
  useCalendarState,
  useCalendarYearPickerState,
} from '@/components/Calendar/hooks/useCalendar.hook';
import styles from '@/components/Calendar/styles/styles.module.css';
import { calendarClassName } from '@/components/Calendar/utilities/calendar.util';
import React, { useCallback, useMemo } from 'react';
import { Button as RacButton } from 'react-aria-components/Button';
import { useCalendarHeading } from 'react-aria/useCalendar';

export type CalendarYearPickerTriggerProps = Omit<
  RacButtonProps,
  'children' | 'render'
> & {
  size?: Button.Props['size'];
  variant?: Button.Props['variant'];
  children?:
    | ReactNode
    | ((values: CalendarYearPickerTriggerContextProps) => ReactNode);
};

export function CalendarYearPickerTrigger({
  children,
  className,
  size,
  variant = Button.ENUMS.Variant.Ghost,
  onKeyDown,
  onPress,
  ...rest
}: CalendarYearPickerTriggerProps) {
  const { isYearPickerOpen, setIsYearPickerOpen } =
    useCalendarYearPickerState();
  const state = useCalendarState();
  const monthYear = useCalendarHeading({}, state);
  const toggle = useCallback(() => {
    setIsYearPickerOpen(!isYearPickerOpen);
  }, [isYearPickerOpen, setIsYearPickerOpen]);
  const values = useMemo(
    () => ({
      isOpen: isYearPickerOpen,
      monthYear,
      toggle,
    }),
    [isYearPickerOpen, monthYear, toggle],
  );

  return (
    <CalendarYearPickerTriggerContext.Provider value={values}>
      <RacButton
        {...rest}
        aria-expanded={isYearPickerOpen}
        aria-label={`${monthYear}, year selector`}
        className={calendarClassName(
          className,
          'mosuk-calendar-year-picker-trigger',
          styles.yearTrigger,
        )}
        data-open={isYearPickerOpen || undefined}
        slot={null}
        onKeyDown={(event) => {
          onKeyDown?.(event);

          if (event.defaultPrevented) {
            return;
          }

          if (event.key === 'Escape' && isYearPickerOpen) {
            event.preventDefault();
            setIsYearPickerOpen(false);
          }
        }}
        onPress={(event) => {
          onPress?.(event);
          toggle();
        }}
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
        {typeof children === 'function' ? children(values) : children}
      </RacButton>
    </CalendarYearPickerTriggerContext.Provider>
  );
}
