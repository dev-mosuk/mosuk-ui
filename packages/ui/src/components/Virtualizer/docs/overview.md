# Virtualizer

Импорт:

```tsx
import {
  Virtualizer,
  GridLayout,
  ListLayout,
  TableLayout,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';
```

Устаревший путь (deprecated): `@mosuk/ui/components/virtualizer`.

## Когда использовать

- Длинные списки, таблицы или сетки внутри `Table` / коллекций react-aria, когда рендер всех строк дорог.
- Пара `Virtualizer` + `layout={TableLayout}` + `data-virtualized` на `Table` — основной сценарий kit (см. docs-сайт).
- Не заменяет пагинацию, если пользователю нужен полный скролл-документ без окна.

## Anatomy

```tsx
<Virtualizer layout={TableLayout} layoutOptions={…}>
  {/* Table / Collection от RAC */}
</Virtualizer>
```

Дополнительные экспорты: `GridLayout`, `ListLayout`, `TableLayout`, `VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS`, тип `TableLayoutProps`.

## Usage

Виртуализация настраивается на `Virtualizer`; разметка таблицы — compound `Table` внутри children.

```tsx
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';
import {
  TableLayout,
  Virtualizer,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';

const rows = Array.from({ length: 500 }, (_, i) => ({ id: String(i), name: `Row ${i}` }));

export default function VirtualTable() {
  return (
    <Virtualizer
      layout={TableLayout}
      layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}
    >
      <Table data-virtualized>
        <Table.Scroll>
          <Table.Content aria-label='Список' className={classNames('h-64', 'overflow-auto')}>
            <Table.Header>
              <Table.Header.Column id='name' isRowHeader>Name</Table.Header.Column>
            </Table.Header>
            <Table.Body items={rows}>
              {(row) => (
                <Table.Body.Row id={row.id}>
                  <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                </Table.Body.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Virtualizer>
  );
}
```

## Examples

### Таблица по умолчанию

```tsx
import { Table } from '@mosuk/ui/components/Table';
import { TableLayout, Virtualizer, VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS } from '@mosuk/ui/components/Virtualizer';

export default function DefaultTableVirtualizer({ children }: { children: React.ReactNode }) {
  return (
    <Virtualizer layout={TableLayout} layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}>
      {children}
    </Virtualizer>
  );
}
```

### List layout (RAC)

```tsx
import { ListLayout, Virtualizer } from '@mosuk/ui/components/Virtualizer';

export default function VirtualList({ children }: { children: React.ReactNode }) {
  return <Virtualizer layout={ListLayout}>{children}</Virtualizer>;
}
```

### Grid layout

```tsx
import { GridLayout, Virtualizer } from '@mosuk/ui/components/Virtualizer';

export default function VirtualGrid({ children }: { children: React.ReactNode }) {
  return <Virtualizer layout={GridLayout}>{children}</Virtualizer>;
}
```

## Styling

`Virtualizer` — re-export `react-aria-components/Virtualizer`; модульных `mosuk-*` стилей у обёртки нет.

| Где стилизовать | Как |
| --- | --- |
| `Table` host | `className`, `variant`, `data-virtualized` |
| `Table.Content` | высота viewport (`h-*`, `overflow-auto`) |
| `Virtualizer` | props RAC (`layoutOptions`, estimated row height) |

Не вешайте на внешний div CSS-переменные table/virtualizer — только props `Table` и layoutOptions.

## API

### `Virtualizer`

Тип: `VirtualizerProps<O>` = `RacVirtualizerProps<O>` из `react-aria-components/Virtualizer`.

Ключевые props (RAC):

| Prop | Тип | Описание |
| --- | --- | --- |
| `layout` | Layout class | `TableLayout` \| `ListLayout` \| `GridLayout` |
| `layoutOptions` | object | Опции layout (для таблицы — `VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS`) |
| `children` | `ReactNode` | Обычно `Table data-virtualized` |

Остальные поля — см. тип RAC в IDE / react-aria docs.

### Экспорты

| Имя | Назначение |
| --- | --- |
| `TableLayout` | Layout для таблиц |
| `ListLayout` | Список |
| `GridLayout` | Сетка |
| `VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS` | Дефолт kit для Table |
| `TableLayoutProps` | Тип опций таблицы |

## Accessibility

- Сохраняйте `aria-label` / `aria-labelledby` на `Table.Content`.
- Виртуализация не убирает необходимость заголовков колонок (`Table.Header.Column`).
- Keyboard navigation — через RAC Table; не перехватывайте фокус на wrapper.

## Anti-patterns

### Bad

```tsx
<div className="virtualizer-wrapper" style={{ height: 400 }}>
  <Table>
    {/* 10k rows without Virtualizer */}
  </Table>
</div>
```

### Good

```tsx
<Virtualizer layout={TableLayout} layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}>
  <Table data-virtualized>…</Table>
</Virtualizer>
```

### Bad

```tsx
<Virtualizer layout={TableLayout}>
  <div className="custom-table">…</div>
</Virtualizer>
```

### Good

```tsx
<Virtualizer layout={TableLayout}>
  <Table data-virtualized>…</Table>
</Virtualizer>
```