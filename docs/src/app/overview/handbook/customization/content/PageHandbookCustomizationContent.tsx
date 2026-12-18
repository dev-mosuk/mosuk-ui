'use client';

import { PageHandbookCustomizationTocConstants } from '@/app/overview/handbook/customization/constants/PageHandbookCustomizationToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHandbookCustomizationContent() {
  // 0. Данные
  const ladderCode = dedent`
    // 1. props kit (variant, size, isDisabled, …)
    // 2. CSS variables theme / feature vars на ancestor
    // 3. className на host - layout и редкие @utility
    // 4. свой примитив приложения, если контракт kit не подходит

    // Нет API createTheme - тема через ThemeProvider и токены пакета
  `;

  const propsCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';
    import { Chip } from '@mosuk/ui/components/Chip';

    <Button variant="outline" size={7} />
    <Chip variant="soft" size={6} />
  `;

  const cssVarsCode = dedent`
    .toolbar {
      --button-size: 7;
    }

    .marketing {
      --color-primary-500: #005bb5;
    }
  `;

  const hostClassNameCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';

    <Button variant="primary" size={8} className="w-full" />
  `;

  const primitiveCode = dedent`
    // Последний шаг: обёртка приложения со своим CSS module,
    // когда нужен другой контракт children или не-kit разметка.
    // Не копируйте исходники @mosuk/ui в src/ приложения.
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookCustomizationTocConstants}>
      <PageArticle title='Customization'>
        <Typography variant='tertiary' type='p3'>
          Как менять вид, не ломая контракт kit. Идите по лестнице сверху вниз -
          каждый следующий шаг дороже.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='ladder' className='scroll-mt-14'>
            Лестница
          </Typography>
          <Typography variant='tertiary' type='p2'>
            props → CSS vars на контейнере → {`className`} host → свой примитив.
            В @mosuk/ui нет {`createTheme`}: light/dark и палитра задаются
            подключением стилей пакета и {`ThemeProvider`}, точечные overrides -
            через переменные и variants.
          </Typography>
        </Article>
        <Code language='tsx' code={ladderCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='props' className='scroll-mt-14'>
            Props
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Публичные enums ({`variant`}, {`size`}, {`press`}, {`animation`}) -
            основной способ. Не изобретайте параллельные props {`color`} /{' '}
            {`tone`} в приложении вокруг kit-кнопки.
          </Typography>
        </Article>
        <Code language='tsx' code={propsCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='css-vars' className='scroll-mt-14'>
            CSS vars
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Feature vars ({`--button-size`} и т.д.) и theme vars (
            {`--color-*`}) на ancestor секции. Подходит для white-label блока,
            не для переопределения children full-designed host.
          </Typography>
        </Article>
        <Code language='css' code={cssVarsCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='host-classname' className='scroll-mt-14'>
            host className
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Ширина, отступы в сетке, редко утилиты пакета на host. Не
            перекрашивайте подпись Tailwind внутри Button - см. Composition.
          </Typography>
        </Article>
        <Code language='tsx' code={hostClassNameCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='primitive' className='scroll-mt-14'>
            Свой примитив
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Когда compound API или visual tier другой - свой компонент в{' '}
            {`shared/app`} или design слое приложения, с токенами из Global.
            Импортируйте kit по public subpath, не форкайте репозиторий в{' '}
            {`node_modules`}.
          </Typography>
        </Article>
        <Code language='tsx' code={primitiveCode} />
      </Section>
    </Content>
  );
}