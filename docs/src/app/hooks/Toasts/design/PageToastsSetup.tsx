import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageToastsSetup() {
  // 0. Данные
  const code = `import { useToasts } from '@mosuk/ui/hooks/Toasts';

export default function Example() {
  const { toast, manager } = useToasts();

  toast.success('Заказ сохранён', {
    comment: 'Можно продолжить оформление',
    action: { children: 'Ок' },
  });

  return null;
}`;

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Подключение</Typography>

      <Code language='tsx' code={code} />
    </Section>
  );
}
