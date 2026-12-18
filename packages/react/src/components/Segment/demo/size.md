```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function LargeSegment() {
  return (
    <Segment size={9} defaultValue="x">
      <Segment.Button value="x">XL</Segment.Button>
      <Segment.Button value="y">XXL</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```