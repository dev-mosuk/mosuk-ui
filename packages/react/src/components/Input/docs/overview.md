# Input

Import: `mosuk-ui/components/input`

```tsx
import { Input } from 'mosuk-ui/components/Input';
```

## Usage

```tsx
<Input
  type='email'
  size={9}
  variant='outline'
  placeholder='name@mosuk.ru'
  value={value}
  onChange={(event) => setValue(event.target.value)}
/>
```

Mask / phone / search are **separate** entrypoints, not flags on this Input.

## Anti-patterns

- No `Typography` inside Input.
- Do not invent a single Input with `mask` prop for phone — use the dedicated package entry if needed.
