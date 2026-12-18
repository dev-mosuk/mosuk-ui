'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorSwatchStyling() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Используйте \`size\` (\`xs\`–\`xl\`) и \`shape\` (\`circle\` \| \`square\`) — на корне появляются \`data-size\` и \`data-shape\`. Заливка: \`--color-swatch-current\`, задаётся kit из пропа \`color\`.

Не подменяйте размер utilities \`size-*\` на корне. \`className\` — для отступов в layout; цвет только через \`color\`, не через родительский \`style\` с CSS-переменной.`}
      </Typography>
    </Section>
  );
}