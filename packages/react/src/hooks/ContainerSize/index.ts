import { useContainerSize as BaseUseContainerSize } from '@/hooks/ContainerSize/useContainerSize.hook';
import { ContainerSize } from '@/hooks/ContainerSize/enums/hook.enums';
import type {
  ContainerMinWidthFlags,
  UseContainerSizeProps,
} from '@/hooks/ContainerSize/useContainerSize.hook';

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