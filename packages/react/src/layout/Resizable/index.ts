import { Resizable as Component } from '@/layout/Resizable/components/component';
import type { ResizableProps } from '@/layout/Resizable/components/component.interface';
import { ResizableHandle } from '@/layout/Resizable/components/handle/component';
import type { ResizableHandleProps } from '@/layout/Resizable/components/handle/component.interface';
import { ResizablePanel } from '@/layout/Resizable/components/panel/component';
import type { ResizablePanelProps } from '@/layout/Resizable/components/panel/component.interface';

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
