```tsx
'use client';

import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function Example() {
  return (
    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Email</Fieldset.Field.Label>
        <Fieldset.Field.Input type='email' placeholder='name@mosuk.ru' />
      </Fieldset.Field>
      <Fieldset.Hint type='info'>На этот адрес придёт ответ.</Fieldset.Hint>
    </Fieldset>
  );
}
```
