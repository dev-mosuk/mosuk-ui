import type { ScreenSize } from '@/hooks/ScreenSize/enums/hook.enums';

export interface UseScreenSizeProps {
  size: ScreenSize;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}
