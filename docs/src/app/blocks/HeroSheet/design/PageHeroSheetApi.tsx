import {
  PageHeroSheetApiRootConstants,
  PageHeroSheetApiHeroConstants,
  PageHeroSheetApiSheetConstants,
  PageHeroSheetApiHandleConstants,
} from '@/app/blocks/HeroSheet/constants/PageHeroSheetApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHeroSheetApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>HeroSheet</Typography>
        <Api items={PageHeroSheetApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>HeroSheet.Hero</Typography>
        <Api items={PageHeroSheetApiHeroConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>HeroSheet.Sheet</Typography>
        <Api items={PageHeroSheetApiSheetConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>HeroSheet.Sheet.Handle</Typography>
        <Api items={PageHeroSheetApiHandleConstants} />
      </div>
    </Section>
  );
}
