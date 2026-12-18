import {
  PageToastsApiMethodsConstants,
  PageToastsApiOptionsConstants,
} from '@/app/services/Toasts/constants/PageToastsApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageToastsApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Methods</Typography>
        <Api items={PageToastsApiMethodsConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ToastOptions</Typography>
        <Api items={PageToastsApiOptionsConstants} />
      </div>
    </Section>
  );
}
