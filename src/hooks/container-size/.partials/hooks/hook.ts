import { CONTAINER_SIZE_DEFAULT_REM_PX } from '@/hooks/container-size/.partials/constants/hook.constants';
import { ContainerSize } from '@/hooks/container-size/.partials/enums/hook.enums';
import type { UseContainerSizeProps } from '@/hooks/container-size/.partials/hooks/hook.interface';
import {
  createEmptyContainerMinWidthFlags,
  getContainerMinWidthFlags,
  resolveContainerSizeWidth,
} from '@/hooks/container-size/.partials/utilities/util';
import { useLayoutEffect, useState, type RefObject } from 'react';

function readRemPx(): number {
  if (typeof document === 'undefined') {
    return CONTAINER_SIZE_DEFAULT_REM_PX;
  }

  const rootFontSize = parseFloat(
    getComputedStyle(document.documentElement).fontSize,
  );

  return Number.isFinite(rootFontSize) && rootFontSize > 0
    ? rootFontSize
    : CONTAINER_SIZE_DEFAULT_REM_PX;
}

const INITIAL_STATE: UseContainerSizeProps = {
  size: ContainerSize.ThirteenXs,
  ...createEmptyContainerMinWidthFlags(),
};

export function useContainerSize(
  ref: RefObject<Element | null>,
): UseContainerSizeProps {
  const [state, setState] = useState<UseContainerSizeProps>(INITIAL_STATE);

  useLayoutEffect(() => {
    const element = ref.current;

    if (!element || typeof ResizeObserver === 'undefined') {
      return;
    }

    const update = (widthPx: number) => {
      const remPx = readRemPx();

      setState({
        size: resolveContainerSizeWidth(widthPx, remPx),
        ...getContainerMinWidthFlags(widthPx, remPx),
      });
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];

      if (!entry) {
        return;
      }

      update(entry.contentRect.width);
    });

    observer.observe(element);
    update(element.getBoundingClientRect().width);

    return () => {
      observer.disconnect();
    };
  }, [ref]);

  return state;
}