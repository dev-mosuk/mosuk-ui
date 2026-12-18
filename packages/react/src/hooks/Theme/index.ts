import { useTheme as BaseUseTheme } from '@/hooks/Theme/hook';
import type { UseThemeProps } from '@/hooks/Theme/hook.interface';
import { Theme } from '@/providers/Theme/provider.enums';

export const useTheme = Object.assign(BaseUseTheme, {
  ENUMS: {
    Theme,
  },
});

export namespace useTheme {
  export type Props = UseThemeProps;
}

export { Theme };
export type { UseThemeProps };
