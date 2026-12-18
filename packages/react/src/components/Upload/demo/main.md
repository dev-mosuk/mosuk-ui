```tsx
'use client';

import { Upload } from '@mosuk/ui/components/Upload';
import { Button } from '@mosuk/ui/components/Button';

export default function Example() {
  return (
    <Upload accept='image/*' onChange={(files) => console.log(files.length)}>
      <Upload.Open>
        <Button size={8} variant='secondary' type='button'>
          Выбрать файл
        </Button>
      </Upload.Open>
    </Upload>
  );
}
```
