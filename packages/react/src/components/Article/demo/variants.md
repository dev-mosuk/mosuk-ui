```tsx
'use client';

import { Article } from '@mosuk/ui/components/Article';
import { Typography } from '@mosuk/ui/components/Typography';

export default function Scenario() {
  return (
    <Article>
      <Typography type="h4">Заголовок</Typography>
      <Typography type="p3" isMuted>
        Анонс материала
      </Typography>
    </Article>
  );
}
```
