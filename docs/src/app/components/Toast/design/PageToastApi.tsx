import {
  PageToastApiCloseConstants,
  PageToastApiItemConstants,
  PageToastApiRootConstants,
} from '@/app/components/Toast/constants/PageToastApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageToastApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Toast</Typography>
        <Api items={PageToastApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Toast.Close</Typography>
        <Api items={PageToastApiCloseConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Toast.Item</Typography>
        <Api items={PageToastApiItemConstants} />
      </div>
    </Section>
  );
}
