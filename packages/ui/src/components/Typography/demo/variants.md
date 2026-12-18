```tsx
'use client';

import { Typography } from '@mosuk/ui/components/Typography';

export default function Scenario() {
  return (
    <>
      <Typography type="h3" variant="primary">
        Заголовок
      </Typography>
      <Typography type="p2">Основной текст. По умолчанию type=p2, variant=secondary.</Typography>
      <Typography type="p4" isMuted>
        Подпись
      </Typography>
    </>
  );
}
```
