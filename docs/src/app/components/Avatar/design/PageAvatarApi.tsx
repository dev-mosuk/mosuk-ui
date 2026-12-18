import {
  PageAvatarApiFallbackConstants,
  PageAvatarApiViewConstants,
  PageAvatarApiRootConstants,
} from '@/app/components/Avatar/constants/PageAvatarApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAvatarApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Avatar</Typography>
        <Api items={PageAvatarApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Avatar.View</Typography>
        <Api items={PageAvatarApiViewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Avatar.Fallback</Typography>
        <Api items={PageAvatarApiFallbackConstants} />
      </div>
    </Section>
  );
}
