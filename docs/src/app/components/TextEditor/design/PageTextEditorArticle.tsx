'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTextEditorArticle() {
  // 0. Рендер
  return (
    <PageArticle title='TextEditor'>
      <Typography variant='tertiary' type='p3'>
        TextEditor - rich text на TipTap. Корень держит editor, Toolbar - команды,
        Content - область ввода.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Значение - JSONContent. onValueChange отдаёт value и details с html,
        text, isEmpty, characters и words. Нужны peer-зависимости @tiptap/*.
      </Typography>
    </PageArticle>
  );
}
