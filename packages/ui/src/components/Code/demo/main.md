```tsx
'use client';

import { Code } from '@mosuk/ui/components/Code';

const source = "export const ok = true;";

export default function Example() {
  return <Code code={source} language="typescript" isLineNumbers />;
}
```
