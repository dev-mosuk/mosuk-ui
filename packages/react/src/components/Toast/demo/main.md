```tsx
'use client';

import classNames from 'classnames';
import { CircleCheck } from 'lucide-react';
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';

export default function Example() {
  const handleShow = () => {
    toastsService.custom(
      <Toast className={classNames('p-4')}>
        <Toast.Item
          toast={{
            type: 'success',
            title: 'Готово',
            description: 'Изменения сохранены',
          }}
        />
      </Toast>,
    );
  };

  return (
    <button type='button' onClick={handleShow}>
      <CircleCheck strokeWidth={2} className={classNames('inline', 'size-4')} />
      Показать toast
    </button>
  );
}
```