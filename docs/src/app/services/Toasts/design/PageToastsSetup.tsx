import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageToastsSetup() {
  // 0. Данные
  const code = `import { toastsService, ToastsService } from '@mosuk/ui/services/Toasts';

toastsService.success('Заказ сохранён', {
  comment: 'Можно продолжить оформление',
  action: { children: 'Ок' },
  variant: ToastsService.ENUMS.Variant.Primary,
});`;

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Подключение</Typography>

      <Code language='tsx' code={code} />
    </Section>
  );
}
