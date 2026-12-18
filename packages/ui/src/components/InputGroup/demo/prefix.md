```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <InputGroup size={9}>
      <InputGroup.Prefix>₽</InputGroup.Prefix>
      <Input type='number' />
    </InputGroup>
  );
}
```
