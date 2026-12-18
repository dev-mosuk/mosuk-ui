'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorPickerArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ColorPicker'>
      <Typography variant='tertiary' type='p3'>
        {`ColorPicker хранит значение Color и открывает поповер по клику на Trigger.
Внутрь Popover кладут ColorArea, ColorSlider, ColorField и другие контролы react-aria.
Из пакета также экспортируются parseColor и getColorChannels для работы с цветом в TS.`}
      </Typography>
    </PageArticle>
  );
}