'use client';
import { Button } from '@/components/Button';
import { Popover } from '@/components/Popover';
import {
  TIME_PICKER_DEFAULT_IS_DISABLED,
  TIME_PICKER_DEFAULT_IS_INVALID,
  TIME_PICKER_DEFAULT_IS_READ_ONLY,
  TIME_PICKER_DEFAULT_OPEN,
  TIME_PICKER_DEFAULT_PLACEHOLDER,
  TIME_PICKER_DEFAULT_VALUE,
} from '@/components/TimePicker/constants/TimePicker.constant';
import styles from '@/components/TimePicker/styles/styles.module.css';
import {
  focusTimeOption,
  formatTime,
  formatTimeUnit,
  scrollTimeOptionIntoView,
  stepTimeUnit,
  TIME_PICKER_HOUR_COUNT,
  TIME_PICKER_MINUTE_COUNT,
} from '@/components/TimePicker/utilities/timePicker.util';
import { Time } from '@internationalized/date';
import classNames from 'classnames';
import { Clock } from 'lucide-react';
import React, {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import type { AriaAttributes, CSSProperties, Ref } from 'react';

export type TimePickerProps = {
  ref?: Ref<HTMLButtonElement>;
  placeholder?: string;
  value?: Time | null;
  defaultValue?: Time | null;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  defaultOpen?: boolean;
  isOpen?: boolean;
  style?: CSSProperties;
  className?: string;
  onChange?: (value: Time | null) => void;
  onOpenChange?: (isOpen: boolean) => void;
  id?: string;
  'aria-label'?: AriaAttributes['aria-label'];
  'aria-labelledby'?: AriaAttributes['aria-labelledby'];
  'aria-describedby'?: AriaAttributes['aria-describedby'];
};

export function TimePicker({
  ref,
  placeholder = TIME_PICKER_DEFAULT_PLACEHOLDER,
  value: valueProp,
  defaultValue = TIME_PICKER_DEFAULT_VALUE,
  isDisabled = TIME_PICKER_DEFAULT_IS_DISABLED,
  isReadOnly = TIME_PICKER_DEFAULT_IS_READ_ONLY,
  isInvalid = TIME_PICKER_DEFAULT_IS_INVALID,
  defaultOpen = TIME_PICKER_DEFAULT_OPEN,
  isOpen: isOpenProp,
  style,
  className,
  onChange,
  onOpenChange,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
}: TimePickerProps) {
  const isOpenControlled = isOpenProp !== undefined;
  const isValueControlled = valueProp !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isOpen = isOpenControlled ? Boolean(isOpenProp) : uncontrolledOpen;
  const value = isValueControlled ? (valueProp ?? null) : uncontrolledValue;
  const [highlightedHour, setHighlightedHour] = useState<number | null>(
    value?.hour ?? null,
  );
  const [highlightedMinute, setHighlightedMinute] = useState<number | null>(
    value?.minute ?? null,
  );
  const [trackedOpen, setTrackedOpen] = useState(isOpen);

  if (isOpen !== trackedOpen) {
    setTrackedOpen(isOpen);

    if (isOpen) {
      setHighlightedHour(value?.hour ?? null);
      setHighlightedMinute(value?.minute ?? null);
    }
  }

  const hourColumnRef = useRef<HTMLDivElement>(null);
  const minuteColumnRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const valueId = useId();
  const isLocked = isDisabled || isReadOnly;

  useLayoutEffect(() => {
    if (!isOpen) {
      wasOpenRef.current = false;

      return;
    }

    const align = () => {
      scrollTimeOptionIntoView(hourColumnRef.current, highlightedHour);
      scrollTimeOptionIntoView(minuteColumnRef.current, highlightedMinute);

      if (wasOpenRef.current || !hourColumnRef.current) {
        return;
      }

      const option = focusTimeOption(hourColumnRef.current);

      if (!option) {
        return;
      }

      option.focus({ preventScroll: true });
      wasOpenRef.current = true;
    };

    align();

    if (wasOpenRef.current) {
      return;
    }

    const frame = requestAnimationFrame(align);

    return () => cancelAnimationFrame(frame);
  }, [highlightedHour, highlightedMinute, isOpen]);

  const handleOpenChange = (next: boolean) => {
    if (isDisabled && next) {
      return;
    }

    if (!isOpenControlled) {
      setUncontrolledOpen(next);
    }

    onOpenChange?.(next);
  };

  const commit = (next: Time | null) => {
    if (isLocked) {
      return;
    }

    setHighlightedHour(next?.hour ?? null);
    setHighlightedMinute(next?.minute ?? null);

    if (!isValueControlled) {
      setUncontrolledValue(next);
    }

    onChange?.(next);
    handleOpenChange(false);
  };

  const highlightHour = (hour: number) => {
    if (isLocked) {
      return;
    }

    setHighlightedHour(hour);
  };

  const commitMinute = (minute: number) => {
    const hour = highlightedHour ?? value?.hour ?? 0;

    commit(new Time(hour, minute));
  };

  const commitNow = () => {
    const now = new Date();

    commit(new Time(now.getHours(), now.getMinutes()));
  };

  const commitSelection = () => {
    const hour = highlightedHour ?? value?.hour ?? 0;
    const minute = highlightedMinute ?? value?.minute ?? 0;

    commit(new Time(hour, minute));
  };

  const clearValue = () => {
    commit(null);
  };

  const labelledBy =
    ariaLabelledBy == null ? undefined : `${ariaLabelledBy} ${valueId}`;

  return (
    <Popover isOpen={isOpen} onOpenChange={handleOpenChange}>
      <Popover.Open
        ref={ref}
        id={id}
        type='button'
        isDisabled={isDisabled}
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        aria-describedby={ariaDescribedBy}
        aria-invalid={isInvalid || undefined}
        aria-readonly={isReadOnly || undefined}
        data-invalid={isInvalid || undefined}
        data-readonly={isReadOnly || undefined}
        style={style}
        className={classNames(
          'mosuk-time-picker',
          'group/time-picker',
          styles.timePicker,
          className,
        )}
      >
        <span
          id={valueId}
          className={styles.value}
          data-placeholder={value == null ? true : undefined}
        >
          {value == null ? placeholder : formatTime(value)}
        </span>
        <Clock aria-hidden='true' className={styles.icon} />
      </Popover.Open>
      <Popover.Overview>
        <Popover.Overview.Popup
          className={classNames('mosuk-time-picker-popup', styles.popup)}
          initialFocus={() => focusTimeOption(hourColumnRef.current)}
        >
          <div className={styles.columns}>
            <TimePickerColumn
              label='Час'
              length={TIME_PICKER_HOUR_COUNT}
              highlighted={highlightedHour}
              isReadOnly={isLocked}
              listRef={hourColumnRef}
              onHighlight={highlightHour}
              onActivate={highlightHour}
            />
            <TimePickerColumn
              label='Минута'
              length={TIME_PICKER_MINUTE_COUNT}
              highlighted={highlightedMinute}
              isReadOnly={isLocked}
              listRef={minuteColumnRef}
              onHighlight={(minute) => {
                if (isLocked) {
                  return;
                }

                setHighlightedMinute(minute);
              }}
              onActivate={commitMinute}
            />
          </div>
          <div className={styles.actions}>
            <Button
              type='button'
              variant='ghost'
              size={6}
              isDisabled={isLocked}
              onClick={commitNow}
            >
              Сейчас
            </Button>
            <Button
              type='button'
              variant='ghost'
              size={6}
              isDisabled={isLocked}
              onClick={clearValue}
            >
              Очистить
            </Button>
            <Button
              type='button'
              variant='primary'
              size={6}
              isDisabled={isLocked}
              onClick={commitSelection}
            >
              ОК
            </Button>
          </div>
        </Popover.Overview.Popup>
      </Popover.Overview>
    </Popover>
  );
}

type TimePickerColumnProps = {
  label: string;
  length: number;
  highlighted: number | null;
  isReadOnly: boolean;
  listRef: RefObject<HTMLDivElement | null>;
  onHighlight: (unit: number) => void;
  onActivate: (unit: number) => void;
};

function TimePickerColumn({
  label,
  length,
  highlighted,
  isReadOnly,
  listRef,
  onHighlight,
  onActivate,
}: TimePickerColumnProps) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (isReadOnly) {
      return;
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }

    event.preventDefault();

    const next = stepTimeUnit(
      highlighted,
      event.key === 'ArrowDown' ? 1 : -1,
      length,
    );

    onHighlight(next);
    listRef.current
      ?.querySelector<HTMLElement>(`[data-value="${next}"]`)
      ?.focus({ preventScroll: true });
  };

  return (
    <div className={styles.column}>
      <span className={styles.caption}>{label}</span>
      <div
        ref={listRef}
        role='listbox'
        aria-label={label}
        aria-readonly={isReadOnly || undefined}
        className={styles.list}
        onKeyDown={onKeyDown}
      >
        {Array.from({ length }, (_, unit) => {
          const isHighlighted = highlighted === unit;

          return (
            <button
              key={unit}
              type='button'
              role='option'
              aria-selected={isHighlighted}
              data-value={unit}
              data-highlighted={isHighlighted || undefined}
              tabIndex={optionTabIndex(unit, highlighted)}
              className={styles.option}
              onClick={() => onActivate(unit)}
            >
              {formatTimeUnit(unit)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function optionTabIndex(unit: number, highlighted: number | null) {
  if (highlighted == null) {
    return unit === 0 ? 0 : -1;
  }

  return unit === highlighted ? 0 : -1;
}
