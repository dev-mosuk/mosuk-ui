import {
  PageKanbanApiCardConstants,
  PageKanbanApiCardHandleConstants,
  PageKanbanApiCardListConstants,
  PageKanbanApiColumnBodyConstants,
  PageKanbanApiColumnConstants,
  PageKanbanApiColumnHeaderConstants,
  PageKanbanApiDropIndicatorConstants,
  PageKanbanApiEmptyConstants,
  PageKanbanApiOverlayConstants,
  PageKanbanApiRootConstants,
  PageKanbanApiUseKanbanColumnConstants,
  PageKanbanApiUseKanbanColumnReturnConstants,
  PageKanbanApiUseKanbanPropsConstants,
  PageKanbanApiUseKanbanReturnConstants,
} from '@/app/components/Kanban/constants/PageKanbanApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageKanbanApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useKanban</Typography>
        <Api items={PageKanbanApiUseKanbanPropsConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useKanban return</Typography>
        <Api items={PageKanbanApiUseKanbanReturnConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useKanbanColumn</Typography>
        <Api items={PageKanbanApiUseKanbanColumnConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useKanbanColumn return</Typography>
        <Api items={PageKanbanApiUseKanbanColumnReturnConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban</Typography>
        <Api items={PageKanbanApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Column</Typography>
        <Api items={PageKanbanApiColumnConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Column.Header</Typography>
        <Api items={PageKanbanApiColumnHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Column.Body</Typography>
        <Api items={PageKanbanApiColumnBodyConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.CardList</Typography>
        <Api items={PageKanbanApiCardListConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Card</Typography>
        <Api items={PageKanbanApiCardConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Card.Handle</Typography>
        <Api items={PageKanbanApiCardHandleConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.DropIndicator</Typography>
        <Api items={PageKanbanApiDropIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Empty</Typography>
        <Api items={PageKanbanApiEmptyConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Kanban.Overlay</Typography>
        <Api items={PageKanbanApiOverlayConstants} />
      </div>
    </Section>
  );
}
