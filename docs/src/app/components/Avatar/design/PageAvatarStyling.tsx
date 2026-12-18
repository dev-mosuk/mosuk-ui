'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAvatarStyling() {
  return (
    <Section className="flex flex-col gap-4">
      <Typography type="h4" id="styling" className="scroll-mt-14">
        Стилизация
      </Typography>
      <Typography type="p3" variant="tertiary">
        `size`, `variant`, `animation`, `press` на host; фото — `Avatar.View`, запас — `Avatar.Fallback`.
      </Typography>
      <Typography type="p3" variant="tertiary">
        className на корне — только layout (ширина, flex, отступы). Цвет и размеры host — через props, не utility на перекраску.
      </Typography>
    </Section>
  );
}
