import { CONTAINER_SIZE_DEFAULT_REM_PX } from '@/hooks/ContainerSize/constants/hook.constants';
import type { ContainerSize } from '@/hooks/ContainerSize/enums/hook.enums';
import { ContainerSize as ContainerSizeEnum } from '@/hooks/ContainerSize/enums/hook.enums';
import {
  createEmptyContainerMinWidthFlags,
  getContainerMinWidthFlags,
  resolveContainerSizeWidth,
} from '@/hooks/ContainerSize/utilities/util';
import { useLayoutEffect, useState, type RefObject } from 'react';

export interface ContainerMinWidthFlags {
  is13xs: boolean;
  is12xs: boolean;
  is11xs: boolean;
  is10xs: boolean;
  is9xs: boolean;
  is8xs: boolean;
  is7xs: boolean;
  is6xs: boolean;
  is5xs: boolean;
  is4xs: boolean;
  is3xs: boolean;
  is2xs: boolean;
  isXs: boolean;
  isSm: boolean;
  isMd: boolean;
  isLg: boolean;
  isXl: boolean;
  is2xl: boolean;
  is3xl: boolean;
  is4xl: boolean;
  is5xl: boolean;
  is6xl: boolean;
  is7xl: boolean;
}

export interface UseContainerSizeProps extends ContainerMinWidthFlags {
  size: ContainerSize;
}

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
  size: ContainerSizeEnum.ThirteenXs,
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