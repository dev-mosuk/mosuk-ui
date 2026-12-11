import {
  SCREEN_SIZE_MIN_WIDTH,
  SCREEN_SIZE_ORDER,
} from '@/hooks/screen-size/.partials/constants/hook.constants';
import { ScreenSize } from '@/hooks/screen-size/.partials/enums/hook.enums';
import type { UseScreenSizeProps } from '@/hooks/screen-size/.partials/hooks/hook.interface';

export function resolveScreenSizeWidth(width: number): ScreenSize {
  let result = ScreenSize.TwoXs;

  for (const size of SCREEN_SIZE_ORDER) {
    if (width >= SCREEN_SIZE_MIN_WIDTH[size]) {
      result = size;
    }
  }

  return result;
}

export function getScreenSizeCategoryFlags(
  size: ScreenSize,
): Pick<UseScreenSizeProps, 'isMobile' | 'isTablet' | 'isDesktop'> {
  const sizeIndex = SCREEN_SIZE_ORDER.indexOf(size);
  const smIndex = SCREEN_SIZE_ORDER.indexOf(ScreenSize.Sm);
  const lgIndex = SCREEN_SIZE_ORDER.indexOf(ScreenSize.Lg);

  return {
    isMobile: sizeIndex < smIndex,
    isTablet: sizeIndex >= smIndex && sizeIndex < lgIndex,
    isDesktop: sizeIndex >= lgIndex,
  };
}