import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageCalendarAnatomyCode />
    </Section>
  );
}

function PageCalendarAnatomyCode() {
  // 0. Данные
  const code = `
<Calendar>
  <Calendar.Header>
    <Calendar.NavButton />
    <Calendar.Heading />
    <Calendar.NavButton />
  </Calendar.Header>
  <Calendar.Grid>
    <Calendar.GridHeader>
      <Calendar.HeaderCell />
    </Calendar.GridHeader>
    <Calendar.GridBody>
      <Calendar.Cell>
        <Calendar.CellIndicator />
      </Calendar.Cell>
    </Calendar.GridBody>
  </Calendar.Grid>
  <Calendar.YearPickerTrigger>
    <Calendar.YearPickerTriggerHeading />
    <Calendar.YearPickerTriggerIndicator />
  </Calendar.YearPickerTrigger>
  <Calendar.YearPickerGrid>
    <Calendar.YearPickerGridBody>
      <Calendar.YearPickerCell />
    </Calendar.YearPickerGridBody>
  </Calendar.YearPickerGrid>
</Calendar>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
