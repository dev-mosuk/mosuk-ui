import { PageCalendarApiConstants } from '@/app/components/Calendar/constants/PageCalendarApi.constant';
import { Api } from '@/shared/app/components/Api';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCalendarApi() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <Api items={PageCalendarApiConstants} />
    </Section>
  );
}
