import { Resizable as Component } from '@/layout/resizable/.partials/components/component';
import type { ResizableProps } from '@/layout/resizable/.partials/components/component.interface';
import { ResizableHandle } from '@/layout/resizable/.partials/components/handle/component';
import type { ResizableHandleProps } from '@/layout/resizable/.partials/components/handle/component.interface';
import { ResizablePanel } from '@/layout/resizable/.partials/components/panel/component';
import type { ResizablePanelProps } from '@/layout/resizable/.partials/components/panel/component.interface';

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
