```tsx
'use client';

import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';

export default function Example() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Indicator>
        <Check strokeWidth={3} />
      </Checkbox.Indicator>
    </Checkbox>
  );
}
```