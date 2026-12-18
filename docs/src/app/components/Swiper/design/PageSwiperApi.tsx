import {
  PageSwiperApiHoverConstants,
  PageSwiperApiNavigationConstants,
  PageSwiperApiNavigationDotConstants,
  PageSwiperApiPrevNextConstants,
  PageSwiperApiRootConstants,
  PageSwiperApiSlideConstants,
} from '@/app/components/Swiper/constants/PageSwiperApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSwiperApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Swiper</Typography>
        <Api items={PageSwiperApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Swiper.Slide</Typography>
        <Api items={PageSwiperApiSlideConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Swiper.Hover</Typography>
        <Api items={PageSwiperApiHoverConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Swiper.Navigation</Typography>
        <Api items={PageSwiperApiNavigationConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Swiper.Navigation.Dot</Typography>
        <Api items={PageSwiperApiNavigationDotConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Swiper.Prev / Swiper.Next</Typography>
        <Api items={PageSwiperApiPrevNextConstants} />
      </div>
    </Section>
  );
}
