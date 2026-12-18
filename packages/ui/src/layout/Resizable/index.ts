import { Resizable as Component } from '@/layout/Resizable/components/Resizable';
import type { ResizableProps } from '@/layout/Resizable/components/Resizable';
import { ResizableHandle } from '@/layout/Resizable/components/ResizableHandle';
import type { ResizableHandleProps } from '@/layout/Resizable/components/ResizableHandle';
import { ResizablePanel } from '@/layout/Resizable/components/ResizablePanel';
import type { ResizablePanelProps } from '@/layout/Resizable/components/ResizablePanel';

export { useGroupRef, usePanelRef } from 'react-resizable-panels';

export const Resizable = Object.assign(Component, {
  Panel: ResizablePanel,
  Handle: ResizableHandle,
});

export namespace Resizable {
  export type Props = ResizableProps;

  export namespace Panel {
    export type Props = ResizablePanelProps;
  }

  export namespace Handle {
    export type Props = ResizableHandleProps;
  }
}