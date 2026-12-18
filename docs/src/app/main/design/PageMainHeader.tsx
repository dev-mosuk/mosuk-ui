import { Article } from '@/shared/app/components/Article';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageMainHeader() {
  return (
    <Section>
      <Article>
        <Typography type='h4'>@mosuk/ui</Typography>

        <Typography variant='tertiary' type='p2'>
          Пакет заточен под Next.js и Tailwind CSS 4: компоненты подключаются по
          отдельным путям, внешность живёт в слоях каскада и утилитах, а не в
          пропах variant и size. Ниже - чем это отличается от типичного UI-кита
          и куда смотреть в этой документации.
        </Typography>
      </Article>
    </Section>
  );
}
