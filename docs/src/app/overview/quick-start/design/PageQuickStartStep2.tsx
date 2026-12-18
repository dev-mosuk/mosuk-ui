import PageQuickStartStep2NextCode from '@/app/overview/quick-start/design/PageQuickStartStep2NextCode';
import { Article } from '@/shared/app/components/Article';
import classNames from 'classnames';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';
import Link from 'next/link';

export default function PageQuickStartStep2() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='step-2' className='scroll-mt-14'>Подключите стили</Typography>

        <Typography variant='tertiary' type='p2'>
          Для корректной настройки стилей mosuk-ui в вашем проекте, выполните
          подключение в корневом файле CSS. Это обеспечит правильную работу
          слоев каскада {''}
          <Link
            href='https://developer.mozilla.org/ru/docs/Web/CSS/Reference/At-rules/@layer'
            target='_blank'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            @layer
          </Link>
          , первичных цветов и вспомогательных {''}
          <Link
            href='https://tailwindcss.com/docs/functions-and-directive'
            target='_blank'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            @utilities
          </Link>{' '}
          .
        </Typography>

        <Typography variant='tertiary' type='p2'>
          Для того чтобы избежать конфликтов между слоями @layer в Tailwind CSS
          и стилями пакета mosuk-ui, важно правильно организовать порядок
          импортов. Если вы используете Tailwind, прямое подключение его
          стандартных стилей может переопределять или дублировать логику слоев
          пакета.
        </Typography>

        <Typography variant='tertiary' type='p2'>
          Чтобы этого избежать, убедитесь, что вы отключили стандартный
          глобальный импорт Tailwind (если он у вас настроен через директивы
          @tailwind), и подключите стили mosuk-ui таким образом, чтобы они
          учитывали структуру слоев.
        </Typography>
      </Article>

      <PageQuickStartStep2NextCode />
    </Section>
  );
}
