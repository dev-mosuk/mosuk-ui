```tsx
'use client';

import { Input } from '@mosuk/ui/components/Input';
import { useState } from 'react';

export default function Example() {
  const [value, setValue] = useState('');

  return (
    <Input
      type='email'
      size={9}
      variant='outline'
      placeholder='name@mosuk.ru'
      value={value}
      onChange={(event) => setValue(event.target.value)}
      className='w-64'
    />
  );
}
```
