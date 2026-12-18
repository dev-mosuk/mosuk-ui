```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function WithSeparator() {
  return (
    <Segment defaultValue="a" variant="primary">
      <Segment.Button value="a">A</Segment.Button>
      <Segment.Button value="b">B</Segment.Button>
      <Segment.Separator />
      <Segment.Button value="c">C</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```