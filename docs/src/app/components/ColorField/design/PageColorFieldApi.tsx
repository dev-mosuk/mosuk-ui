import {
  PageColorFieldApiGroupConstants,
  PageColorFieldApiInputConstants,
  PageColorFieldApiPrefixConstants,
  PageColorFieldApiRootConstants,
  PageColorFieldApiSuffixConstants,
} from '@/app/components/ColorField/constants/PageColorFieldApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorFieldApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorField</Typography>
        <Api items={PageColorFieldApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorField.Group</Typography>
        <Api items={PageColorFieldApiGroupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorField.Input</Typography>
        <Api items={PageColorFieldApiInputConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorField.Prefix</Typography>
        <Api items={PageColorFieldApiPrefixConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorField.Suffix</Typography>
        <Api items={PageColorFieldApiSuffixConstants} />
      </div>
    </Section>
  );
}