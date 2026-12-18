'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBadgeA11y() {
  return (
    <Section className="flex flex-col gap-4">
      <Typography type="h4" id="a11y" className="scroll-mt-14">
        Доступность
      </Typography>
      <Typography type="p3" variant="tertiary">
        Счётчик в `aria-label` trigger. Декоративная точка — `aria-hidden` при наличии текстового статуса.
      </Typography>
      <Typography type="p3" variant="tertiary">
        Подробнее: kit docs/overview.md — раздел Accessibility и Anti-patterns (запрет CSS variables на родителе).
      </Typography>
    </Section>
  );
}
