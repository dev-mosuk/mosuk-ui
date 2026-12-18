```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function VerticalSegment() {
  return (
    <Segment orientation="vertical" defaultValue="1" variant="outline">
      <Segment.Button value="1">Первый</Segment.Button>
      <Segment.Button value="2">Второй</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```