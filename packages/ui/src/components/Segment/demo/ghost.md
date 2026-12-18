```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function GhostSegment() {
  return (
    <Segment variant="ghost" defaultValue="d">
      <Segment.Button value="d">День</Segment.Button>
      <Segment.Button value="w">Неделя</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```