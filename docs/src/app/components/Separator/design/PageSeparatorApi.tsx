import { PageSeparatorApiRootConstants } from '@/app/components/Separator/constants/PageSeparatorApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSeparatorApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Separator</Typography>
        <Api items={PageSeparatorApiRootConstants} />
      </div>
    </Section>
  );
}
