import {
  PageLinkApiRootConstants,
  PageLinkApiIconConstants,
} from '@/app/components/Link/constants/PageLinkApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageLinkApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Link</Typography>
        <Api items={PageLinkApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Link.Icon</Typography>
        <Api items={PageLinkApiIconConstants} />
      </div>
    </Section>
  );
}
