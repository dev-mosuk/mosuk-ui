'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageButtonActionsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ButtonActions'>
      <Typography variant='tertiary' type='p3'>
        ButtonActions группирует кнопки одного сценария: сохранить и отменить, подтвердить и закрыть.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        По умолчанию это nav с orientation=horizontal и align=end. isDisabled глушит всю панель.
      </Typography>
    </PageArticle>
  );
}
