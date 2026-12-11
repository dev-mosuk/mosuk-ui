import { useScreenSize as BaseUseScreenSize } from '@/hooks/screen-size/.partials/hooks/hook';
import { ScreenSize } from '@/hooks/screen-size/.partials/enums/hook.enums';
import type { UseScreenSizeProps } from '@/hooks/screen-size/.partials/hooks/hook.interface';
import {
  getScreenSizeCategoryFlags,
  resolveScreenSizeWidth,
} from '@/hooks/screen-size/.partials/utilities/util';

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
