'use client';

import { Api, type ApiItem } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export type KitCssVarRow = ApiItem & {
  name: string;
  description: string;
};

export type PageKitStylingSectionProps = {
  id?: string;
  title?: string;
  intro: string;
  variantNote?: string;
  cssVars: KitCssVarRow[];
  dataAttrs?: KitCssVarRow[];
  classNameNote?: string;
};

export default function PageKitStylingSection(props: PageKitStylingSectionProps) {
  const id = props.id ?? 'styling';

  return (
    <Section className={classNames('flex flex-col gap-6')}>
      <Typography type='h4' id={id} className='scroll-mt-14'>
        {props.title ?? 'Styling'}
      </Typography>

      <Typography type='p3' variant='tertiary'>
        {props.intro}
      </Typography>

      {props.variantNote ? (
        <Typography type='p3' variant='tertiary'>
          {props.variantNote}
        </Typography>
      ) : null}

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CSS variables (kit-owned)</Typography>
        <Api items={props.cssVars} />
      </div>

      {props.dataAttrs?.length ? (
        <div className={classNames('flex flex-col gap-3')}>
          <Typography type='h4'>data-*</Typography>
          <Api items={props.dataAttrs} />
        </div>
      ) : null}

      {props.classNameNote ? (
        <Typography type='p3' variant='tertiary'>
          {props.classNameNote}
        </Typography>
      ) : null}
    </Section>
  );
}