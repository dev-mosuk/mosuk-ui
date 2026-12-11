import {
  CONTAINER_SIZE_MIN_WIDTH_REM,
  CONTAINER_SIZE_ORDER,
} from '@/hooks/container-size/.partials/constants/hook.constants';
import { ContainerSize } from '@/hooks/container-size/.partials/enums/hook.enums';
import type { ContainerMinWidthFlags } from '@/hooks/container-size/.partials/hooks/hook.interface';

const FLAG_KEY_BY_SIZE: Record<ContainerSize, keyof ContainerMinWidthFlags> = {
  [ContainerSize.ThirteenXs]: 'is13xs',
  [ContainerSize.TwelveXs]: 'is12xs',
  [ContainerSize.ElevenXs]: 'is11xs',
  [ContainerSize.TenXs]: 'is10xs',
  [ContainerSize.NineXs]: 'is9xs',
  [ContainerSize.EightXs]: 'is8xs',
  [ContainerSize.SevenXs]: 'is7xs',
  [ContainerSize.SixXs]: 'is6xs',
  [ContainerSize.FiveXs]: 'is5xs',
  [ContainerSize.FourXs]: 'is4xs',
  [ContainerSize.ThreeXs]: 'is3xs',
  [ContainerSize.TwoXs]: 'is2xs',
  [ContainerSize.Xs]: 'isXs',
  [ContainerSize.Sm]: 'isSm',
  [ContainerSize.Md]: 'isMd',
  [ContainerSize.Lg]: 'isLg',
  [ContainerSize.Xl]: 'isXl',
  [ContainerSize.TwoXl]: 'is2xl',
  [ContainerSize.ThreeXl]: 'is3xl',
  [ContainerSize.FourXl]: 'is4xl',
  [ContainerSize.FiveXl]: 'is5xl',
  [ContainerSize.SixXl]: 'is6xl',
  [ContainerSize.SevenXl]: 'is7xl',
};

export function createEmptyContainerMinWidthFlags(): ContainerMinWidthFlags {
  return {
    is13xs: false,
    is12xs: false,
    is11xs: false,
    is10xs: false,
    is9xs: false,
    is8xs: false,
    is7xs: false,
    is6xs: false,
    is5xs: false,
    is4xs: false,
    is3xs: false,
    is2xs: false,
    isXs: false,
    isSm: false,
    isMd: false,
    isLg: false,
    isXl: false,
    is2xl: false,
    is3xl: false,
    is4xl: false,
    is5xl: false,
    is6xl: false,
    is7xl: false,
  };
}

export function resolveContainerSizeWidth(
  widthPx: number,
  remPx: number,
): ContainerSize {
  let result = ContainerSize.ThirteenXs;

  for (const token of CONTAINER_SIZE_ORDER) {
    if (widthPx >= CONTAINER_SIZE_MIN_WIDTH_REM[token] * remPx) {
      result = token;
    }
  }

  return result;
}

export function getContainerMinWidthFlags(
  widthPx: number,
  remPx: number,
): ContainerMinWidthFlags {
  const flags = createEmptyContainerMinWidthFlags();

  for (const token of CONTAINER_SIZE_ORDER) {
    const flagKey = FLAG_KEY_BY_SIZE[token];
    flags[flagKey] = widthPx >= CONTAINER_SIZE_MIN_WIDTH_REM[token] * remPx;
  }

  return flags;
}