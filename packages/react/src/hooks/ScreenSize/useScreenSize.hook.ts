import {
  SCREEN_SIZE_MIN_WIDTH,
  SCREEN_SIZE_ORDER,
} from '@/hooks/ScreenSize/constants/hook.constants';
import { ScreenSize } from '@/hooks/ScreenSize/enums/hook.enums';
import {
  getScreenSizeCategoryFlags,
  resolveScreenSizeWidth,
} from '@/hooks/ScreenSize/utilities/util';
import { useEffect, useState } from 'react';

export interface UseScreenSizeProps {
  size: ScreenSize;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

function getSize(): ScreenSize {
  if (typeof window === 'undefined') {
    return ScreenSize.TwoXs;
  }

  return resolveScreenSizeWidth(window.innerWidth);
}

export function useScreenSize(): UseScreenSizeProps {
  const [size, setSize] = useState<ScreenSize>(ScreenSize.TwoXs);

  useEffect(() => {
    const update = () => {
      setSize(getSize());
    };

    update();

    const medias = SCREEN_SIZE_ORDER.filter(
      (breakpoint) => SCREEN_SIZE_MIN_WIDTH[breakpoint] > 0,
    ).map((breakpoint) =>
      window.matchMedia(`(min-width: ${SCREEN_SIZE_MIN_WIDTH[breakpoint]}px)`),
    );

    for (const media of medias) {
      media.addEventListener('change', update);
    }

    return () => {
      for (const media of medias) {
        media.removeEventListener('change', update);
      }
    };
  }, []);

  return {
    size,
    ...getScreenSizeCategoryFlags(size),
  };
}