import { useScreenSize as BaseUseScreenSize } from '@/hooks/ScreenSize/useScreenSize.hook';
import { ScreenSize } from '@/hooks/ScreenSize/enums/hook.enums';
import type { UseScreenSizeProps } from '@/hooks/ScreenSize/useScreenSize.hook';
import {
  getScreenSizeCategoryFlags,
  resolveScreenSizeWidth,
} from '@/hooks/ScreenSize/utilities/util';

export const useScreenSize = Object.assign(BaseUseScreenSize, {
  ENUMS: {
    Size: ScreenSize,
  },
});

export namespace useScreenSize {
  export type Props = UseScreenSizeProps;
}

export { ScreenSize, getScreenSizeCategoryFlags, resolveScreenSizeWidth };
export type { UseScreenSizeProps };