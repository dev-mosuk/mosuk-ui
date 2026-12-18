import { Article } from '@/shared/app/components/Article';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';

export default function PageQuickStartStep1() {
  return (
    <Section>
      <Article>
        <Typography type='h4' id='step-1' className='scroll-mt-14'>Установите пакет</Typography>

        <Typography variant='tertiary' type='p2'>
          Для установки пакета mosuk-ui выполните следующую команду в терминале
          вашего проекта:
        </Typography>
      </Article>

      <PageQuickStartStep1Code />

      <Typography variant='tertiary' type='p2'>
        mosuk-ui поддерживает технологию tree-shaking, благодаря чему в итоговый
        бандл вашего приложения будут включены только те компоненты, которые вы
        фактически используете в коде. Это позволяет оптимизировать размер
        сборки и повысить производительность вашего проекта.
      </Typography>
    </Section>
  );
}

function PageQuickStartStep1Code() {
  const code = dedent`npm install ${process.env.NEXT_PUBLIC_SERVICE_NAME}`;

  return <Code language='bash' code={code} />;
}
