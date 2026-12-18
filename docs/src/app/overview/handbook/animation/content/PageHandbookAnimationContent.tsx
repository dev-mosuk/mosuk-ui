'use client';

import { PageHandbookAnimationTocConstants } from '@/app/overview/handbook/animation/constants/PageHandbookAnimationToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHandbookAnimationContent() {
  // 0. Данные
  const pressCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';

    <Button variant="primary" size={8} press="scale">
      Сохранить
    </Button>

    <Button variant="ghost" size={8} press={false}>
      Без отклика
    </Button>

    // none | scale | highlight | ripple
  `;

  const animationCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';

    <Button variant="primary" size={8} isLoading animation="shimmer">
      Загрузка
    </Button>

  `;

  const reducedMotionCode = dedent`
    /* Kit учитывает prefers-reduced-motion в CSS и части JS-анимаций */

    @media (prefers-reduced-motion: reduce) {
      /* motion на host сокращается */
    }

    // Не добавляйте тяжёлую motion поверх press/loading без проверки OS-настройки
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookAnimationTocConstants}>
      <PageArticle title='Animation'>
        <Typography variant='tertiary' type='p3'>
          Отклик на нажатие и loading-motion на action-host. Задаётся props kit,
          не произвольным CSS на children.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='press' className='scroll-mt-14'>
            press
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Prop {`press`} на Button: {`none`}, {`scale`}, {`highlight`},{' '}
            {`ripple`}. Значение {`false`} - без отклика. У Toggle.Button по
            умолчанию часто {`press="none"`} - не переопределяйте без причины.
            Другие action-host (avatar, badge, card) имеют свои press-утилиты в
            пакете стилей - смотрите доку фичи.
          </Typography>
        </Article>
        <Code language='tsx' code={pressCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='animation' className='scroll-mt-14'>
            animation
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Prop {`animation`} на Button: {`none`} или {`shimmer`} (типично с{' '}
            {`isLoading`}). Loading-состояние уже стилизует host через{' '}
            {`data-loading`} - не дублируйте спиннером поверх children.
          </Typography>
        </Article>
        <Code language='tsx' code={animationCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='reduced-motion' className='scroll-mt-14'>
            Reduced motion
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Уважайте {`prefers-reduced-motion: reduce`}: kit сокращает motion в
            CSS и в части scroll/transition утилит. В приложении не навешивайте
            длительные transition на те же узлы, что уже анимирует kit press,
            без проверки системной настройки.
          </Typography>
        </Article>
        <Code language='css' code={reducedMotionCode} />
      </Section>
    </Content>
  );
}