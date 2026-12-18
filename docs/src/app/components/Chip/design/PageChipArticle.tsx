'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChipArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Chip'>
      <Typography variant='tertiary' type='p3'>
        Chip - компактная метка для фильтров, статусов и категорий. Не путать с
        MultiSelect.Chips.Chip - там используется Button.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        По умолчанию рендерится как span. Для кликабельных фильтров задайте
        as=&quot;button&quot; и состояния isActive / isDisabled.
      </Typography>
    </PageArticle>
  );
}
