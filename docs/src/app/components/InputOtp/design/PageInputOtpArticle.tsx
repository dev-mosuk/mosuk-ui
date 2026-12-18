'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageInputOtpArticle() {
  // 0. Рендер
  return (
    <PageArticle title='InputOtp'>
      <Typography variant='tertiary' type='p3'>
        InputOtp - поле одноразового кода: ячейки на базе Input. Variant и size
        задают на корне; isDanger - на ячейке. Ниже - контролируемый код из 4
        цифр.
      </Typography>
    </PageArticle>
  );
}
