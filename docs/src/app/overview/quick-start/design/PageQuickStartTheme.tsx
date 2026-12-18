import { Article } from '@/shared/app/components/Article';
import { Code } from '@/shared/app/components/Code';
import classNames from 'classnames';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageQuickStartTheme() {
  // 0. Данные
  const code = dedent`
    import { ThemeProvider } from '@mosuk/ui/providers/Theme';
    import { useTheme } from '@mosuk/ui/hooks/Theme';

    // ThemeProvider пишет data-theme на <html> (light | dark).
    const { theme, setTheme } = useTheme();
  `;

  // 1. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='theme' className='scroll-mt-14'>
          Тема
        </Typography>
        <Typography variant='tertiary' type='p2'>
          <code>ThemeProvider</code> и <code>useTheme</code> переключают только
          light | dark через <code>data-theme</code>. Глубина токенов -{' '}
          <Link
            href='/overview/handbook/styling'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Styling
          </Link>
          .
        </Typography>
      </Article>
      <Code language='tsx' code={code} />
    </Section>
  );
}
