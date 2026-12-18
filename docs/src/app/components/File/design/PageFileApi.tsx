import {
  PageFileApiFallbackConstants,
  PageFileApiIconConstants,
  PageFileApiRootConstants,
  PageFileApiViewConstants,
} from '@/app/components/File/constants/PageFileApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageFileApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>File</Typography>
        <Api items={PageFileApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>File.View</Typography>
        <Api items={PageFileApiViewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>File.Fallback</Typography>
        <Api items={PageFileApiFallbackConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>File.Icon</Typography>
        <Api items={PageFileApiIconConstants} />
      </div>
    </Section>
  );
}