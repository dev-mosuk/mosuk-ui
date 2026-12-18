import { useTheme as BaseUseTheme } from '@/hooks/Theme/useTheme.hook';
import type { UseThemeProps } from '@/hooks/Theme/useTheme.hook';
import { Theme } from '@/providers/Theme/enums/Theme.enums';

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