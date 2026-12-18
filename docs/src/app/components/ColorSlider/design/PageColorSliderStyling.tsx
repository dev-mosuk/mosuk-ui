'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorSliderStyling() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`\`channel\` обязателен; \`orientation\` — \`data-orientation\` на корне. Ширина/высота: \`className\` на корне (\`w-*\` / \`h-*\` для vertical).

\`ColorSlider.Track\` задаёт \`--track-start-color\` и \`--track-end-color\` и фон шкалы. Не задавайте \`--track-*\` на родителе. Thumb красится из RAC \`defaultStyle\`, не отдельной kit-переменной.`}
      </Typography>
    </Section>
  );
}