```tsx
'use client';

import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export default function Scenario() {
  return (
    <AvatarGroup max={3}>
      <Avatar><Avatar.Fallback>A</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>B</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>C</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>D</Avatar.Fallback></Avatar>
      <AvatarGroup.Count />
    </AvatarGroup>
  );
}
```
