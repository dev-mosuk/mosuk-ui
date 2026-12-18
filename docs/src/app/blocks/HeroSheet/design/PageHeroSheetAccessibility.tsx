'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHeroSheetAccessibility() {
  return (
    <Section>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`HeroSheet.Sheet.Handle — основная touch-зона жеста: оставляйте достаточную высоту и видимый affordance.
При isDisabled контент sheet должен оставаться доступен скроллом, если панель не блокирует страницу.
Декоративные изображения в Hero — с alt; controlled-сценарии не должны ловить фокус как модалка без необходимости.`}
      </Typography>
    </Section>
  );
}