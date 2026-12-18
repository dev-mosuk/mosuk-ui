import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageThemeSetup() {
  // 0. Данные
  const code = `import { useTheme } from '@mosuk/ui/hooks/Theme';
import { Theme } from '@mosuk/ui/providers/Theme';

export default function Example() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type='button'
      onClick={() =>
        setTheme(theme === Theme.Dark ? Theme.Light : Theme.Dark)
      }
    >
      {theme}
    </button>
  );
}`;

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Подключение</Typography>

      <Code language='tsx' code={code} />
    </Section>
  );
}
