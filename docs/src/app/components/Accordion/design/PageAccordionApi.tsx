'use client';

import {
  PageAccordionApiContentConstants,
  PageAccordionApiHeaderConstants,
  PageAccordionApiItemConstants,
  PageAccordionApiRootConstants,
} from '@/app/components/Accordion/constants/PageAccordionApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAccordionApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Accordion</Typography>
        <Api items={PageAccordionApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Accordion.Item</Typography>
        <Api items={PageAccordionApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Accordion.Header</Typography>
        <Api items={PageAccordionApiHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Accordion.Content</Typography>
        <Api items={PageAccordionApiContentConstants} />
      </div>
    </Section>
  );
}
