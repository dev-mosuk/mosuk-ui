'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageStepperArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Stepper'>
      <Typography variant='tertiary' type='p3'>
        {`Stepper показывает прогресс по шагам.
Слои: Stepper, Stepper.Step и Stepper.Progress. Клики работают только с onStepChange.`}
      </Typography>
    </PageArticle>
  );
}
