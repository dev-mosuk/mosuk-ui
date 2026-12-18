import {
  PageThemeApiEnumConstants,
  PageThemeApiRootConstants,
} from '@/app/providers/Theme/constants/PageThemeApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageThemeApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ThemeProvider</Typography>
        <Api items={PageThemeApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Theme</Typography>
        <Api items={PageThemeApiEnumConstants} />
      </div>
    </Section>
  );
}
