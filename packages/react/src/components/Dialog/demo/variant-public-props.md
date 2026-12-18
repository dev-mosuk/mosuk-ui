```tsx
'use client';

import { Dialog } from '@mosuk/ui/components/Dialog';

export default function Example() {
  return (
    <Dialog>
      <Dialog.Open>Открыть</Dialog.Open>
      <Dialog.Viewport>
        <Dialog.Viewport.Backdrop />
        <Dialog.Viewport.Popup variant='secondary'>
          <Dialog.Viewport.Popup.Body>Фон popup через variant, не --dialog-bg на родителе.</Dialog.Viewport.Popup.Body>
        </Dialog.Viewport.Popup>
      </Dialog.Viewport>
    </Dialog>
  );
}
```