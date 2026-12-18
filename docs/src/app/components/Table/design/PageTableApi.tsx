'use client';

import {
  PageTableApiBodyConstants,
  PageTableApiCellConstants,
  PageTableApiCollectionConstants,
  PageTableApiColumnConstants,
  PageTableApiContentConstants,
  PageTableApiContentFootColumnConstants,
  PageTableApiContentFootConstants,
  PageTableApiFooterConstants,
  PageTableApiHeaderConstants,
  PageTableApiLoadMoreConstants,
  PageTableApiLoadMoreContentConstants,
  PageTableApiResizerConstants,
  PageTableApiRootConstants,
  PageTableApiRowConstants,
  PageTableApiScrollConstants,
  PageTableApiSortableConstants,
  PageTableApiTableLayoutConstants,
  PageTableApiVirtualizerConstants,
} from '@/app/components/Table/constants/PageTableApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTableApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table</Typography>
        <Api items={PageTableApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Scroll</Typography>
        <Api items={PageTableApiScrollConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Content</Typography>
        <Api items={PageTableApiContentConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Header</Typography>
        <Api items={PageTableApiHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Header.Column</Typography>
        <Api items={PageTableApiColumnConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Header.Column.Sortable</Typography>
        <Api items={PageTableApiSortableConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Header.Column.Resizer</Typography>
        <Api items={PageTableApiResizerConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Body</Typography>
        <Api items={PageTableApiBodyConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Body.Row</Typography>
        <Api items={PageTableApiRowConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Body.Row.Cell</Typography>
        <Api items={PageTableApiCellConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Body.Row.Collection</Typography>
        <Api items={PageTableApiCollectionConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Body.LoadMore</Typography>
        <Api items={PageTableApiLoadMoreConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Body.LoadMore.Content</Typography>
        <Api items={PageTableApiLoadMoreContentConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Virtualizer</Typography>
        <Api items={PageTableApiVirtualizerConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TableLayout</Typography>
        <Api items={PageTableApiTableLayoutConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Content.Foot</Typography>
        <Api items={PageTableApiContentFootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Content.Foot.Column</Typography>
        <Api items={PageTableApiContentFootColumnConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Table.Footer</Typography>
        <Api items={PageTableApiFooterConstants} />
      </div>
    </Section>
  );
}
