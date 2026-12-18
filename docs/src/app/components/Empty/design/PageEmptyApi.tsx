import {
  PageEmptyApiButtonConstants,
  PageEmptyApiCommentConstants,
  PageEmptyApiIconConstants,
  PageEmptyApiRootConstants,
  PageEmptyApiSubjectConstants,
} from '@/app/components/Empty/constants/PageEmptyApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageEmptyApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Empty</Typography>
        <Api items={PageEmptyApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Empty.Icon</Typography>
        <Api items={PageEmptyApiIconConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Empty.Subject</Typography>
        <Api items={PageEmptyApiSubjectConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Empty.Comment</Typography>
        <Api items={PageEmptyApiCommentConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Empty.Button</Typography>
        <Api items={PageEmptyApiButtonConstants} />
      </div>
    </Section>
  );
}
