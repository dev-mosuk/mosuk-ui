import type { ContainerSize } from '@/hooks/container-size/.partials/enums/hook.enums';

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