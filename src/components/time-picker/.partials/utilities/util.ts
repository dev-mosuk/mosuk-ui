import type { Time } from '@internationalized/date';

export const TIME_PICKER_HOUR_COUNT = 24;
export const TIME_PICKER_MINUTE_COUNT = 60;

export function formatTimeUnit(value: number) {
  return String(value).padStart(2, '0');
}

export function formatTime(time: Time) {
  return `${formatTimeUnit(time.hour)}:${formatTimeUnit(time.minute)}`;
}

export function stepTimeUnit(
  current: number | null,
  delta: number,
  length: number,
) {
  if (current == null) {
    return delta > 0 ? 0 : length - 1;
  }

  return (current + delta + length) % length;
}

export function scrollTimeOptionIntoView(
  list: HTMLElement | null,
  unit: number | null,
) {
  if (!list) {
    return;
  }

  const option =
    unit == null
      ? list.querySelector<HTMLElement>('button')
      : list.querySelector<HTMLElement>(`[data-value="${unit}"]`);

  if (!option) {
    return;
  }

  list.scrollTop =
    option.offsetTop - list.clientHeight / 2 + option.offsetHeight / 2;
}

export function focusTimeOption(column: HTMLElement | null) {
  if (!column) {
    return null;
  }

  return (
    column.querySelector<HTMLElement>('[data-highlighted]') ??
    column.querySelector<HTMLElement>('button')
  );
}
