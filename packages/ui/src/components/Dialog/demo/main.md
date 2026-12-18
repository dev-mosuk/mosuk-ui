```tsx
'use client';

import { X } from 'lucide-react';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Dialog } from '@mosuk/ui/components/Dialog';

export default function Example() {
  return (
    <Dialog>
      <Dialog.Open render={<Button size={8} variant='primary' />}>
        Открыть
      </Dialog.Open>
      <Dialog.Viewport>
        <Dialog.Viewport.Backdrop />
        <Dialog.Viewport.Popup>
          <Dialog.Close
            render={<Button size={8} format='icon' variant='ghost' />}
            className={classNames('absolute top-2 right-2 z-10')}
          >
            <X strokeWidth={1.5} />
          </Dialog.Close>
          <Dialog.Viewport.Popup.Header>
            <span className={classNames('text-sm', 'font-medium')}>
              Подтверждение
            </span>
          </Dialog.Viewport.Popup.Header>
          <Dialog.Viewport.Popup.Body>
            <span
              className={classNames(
                'text-sm',
                'text-gray-500',
                'font-light',
                'leading-relaxed',
              )}
            >
              Модальное окно для действия, которое нужно подтвердить или
              показать крупный контент.
            </span>
          </Dialog.Viewport.Popup.Body>
          <Dialog.Viewport.Popup.Footer
            className={classNames('flex items-center justify-end', 'gap-2')}
          >
            <Dialog.Close render={<Button size={8} variant='secondary' />}>
              Отмена
            </Dialog.Close>
            <Dialog.Close render={<Button size={8} variant='primary' />}>
              Подтвердить
            </Dialog.Close>
          </Dialog.Viewport.Popup.Footer>
        </Dialog.Viewport.Popup>
      </Dialog.Viewport>
    </Dialog>
  );
}
```
