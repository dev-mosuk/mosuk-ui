import { useScreenSize as BaseUseScreenSize } from '@/hooks/ScreenSize/hooks/hook';
import { ScreenSize } from '@/hooks/ScreenSize/enums/hook.enums';
import type { UseScreenSizeProps } from '@/hooks/ScreenSize/hooks/hook.interface';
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
