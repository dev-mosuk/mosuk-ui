```tsx
'use client';

import { InputOtp } from '@mosuk/ui/components/InputOtp';

export default function Example() {
  return (
    <InputOtp length={6} variant='outline' size={9}>
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
    </InputOtp>
  );
}
```
