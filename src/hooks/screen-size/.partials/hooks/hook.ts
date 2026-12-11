import {
  SCREEN_SIZE_MIN_WIDTH,
  SCREEN_SIZE_ORDER,
} from '@/hooks/screen-size/.partials/constants/hook.constants';
import { ScreenSize } from '@/hooks/screen-size/.partials/enums/hook.enums';
import type { UseScreenSizeProps } from '@/hooks/screen-size/.partials/hooks/hook.interface';
import {
  getScreenSizeCategoryFlags,
  resolveScreenSizeWidth,
} from '@/hooks/screen-size/.partials/utilities/util';
import { useEffect, useState } from 'react';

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