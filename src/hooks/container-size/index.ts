import { useContainerSize as BaseUseContainerSize } from '@/hooks/container-size/.partials/hooks/hook';
import { ContainerSize } from '@/hooks/container-size/.partials/enums/hook.enums';
import type {
  ContainerMinWidthFlags,
  UseContainerSizeProps,
} from '@/hooks/container-size/.partials/hooks/hook.interface';

export const useContainerSize = Object.assign(BaseUseContainerSize, {
  ENUMS: {
    Size: ContainerSize,
  },
});

export namespace useContainerSize {
  export type Props = UseContainerSizeProps;
}

export { ContainerSize };
export type { ContainerMinWidthFlags, UseContainerSizeProps };