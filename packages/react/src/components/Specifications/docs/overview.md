# Specifications

Список пар «термин — значение» (как dl) с точками-лидерами. Состав: `Specifications.Item` + `Term` / `Separator` / `Value`.

Импорт: `import { Specifications } from '@mosuk/ui/components/Specifications';`  
Legacy (deprecated): `@mosuk/ui/components/specifications`.

## Когда использовать

- Характеристики товара, параметры тарифа, метаданные сущности.
- Табличный вид без полноценного `Table`.
- Выравнивание значений вправо через kit.

## Anatomy

```tsx
<Specifications>
  <Specifications.Item>
    <Specifications.Item.Term>Масса</Specifications.Item.Term>
    <Specifications.Item.Separator />
    <Specifications.Item.Value>1.2 кг</Specifications.Item.Value>
  </Specifications.Item>
</Specifications>
```

## Usage

```tsx
import { Specifications } from '@mosuk/ui/components/Specifications';

export function ProductSpecs() {
  return (
    <Specifications>
      <Specifications.Item>
        <Specifications.Item.Term>Артикул</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>SKU-42</Specifications.Item.Value>
      </Specifications.Item>
      <Specifications.Item>
        <Specifications.Item.Term>Цвет</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>Графит</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>
  );
}
```

## Examples

### Короткий список

```tsx
import { Specifications } from '@mosuk/ui/components/Specifications';

export function ShortList() {
  return (
    <Specifications className="max-w-md">
      <Specifications.Item>
        <Specifications.Item.Term>Версия</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>2.4.1</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>
  );
}
```

### Длинные подписи

```tsx
import { Specifications } from '@mosuk/ui/components/Specifications';

export function LongLabels() {
  return (
    <Specifications>
      <Specifications.Item>
        <Specifications.Item.Term>Гарантийный срок обслуживания</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>24 мес</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>
  );
}
```

### Несколько колонок значений

```tsx
import { Specifications } from '@mosuk/ui/components/Specifications';

export function MultiValue() {
  return (
    <Specifications>
      <Specifications.Item>
        <Specifications.Item.Term>Интерфейсы</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>USB-C, HDMI 2.1</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>
  );
}
```

### Смешение с Typography

```tsx
import { Specifications } from '@mosuk/ui/components/Specifications';
import { Typography } from '@mosuk/ui/components/Typography';

export function WithHeading() {
  return (
    <section className="flex flex-col gap-3">
      <Typography type="h4">Параметры</Typography>
      <Specifications>{/* items */}</Specifications>
    </section>
  );
}
```

### Пустое значение

```tsx
import { Specifications } from '@mosuk/ui/components/Specifications';

export function EmptyValue() {
  return (
    <Specifications.Item>
      <Specifications.Item.Term>Опция</Specifications.Item.Term>
      <Specifications.Item.Separator />
      <Specifications.Item.Value>—</Specifications.Item.Value>
    </Specifications.Item>
  );
}
```

## Styling

### Props

Корень — стандартные `HTMLAttributes<HTMLDivElement>`. Визуал рядов — CSS модуля.

### data-*

Публичных data-атрибутов нет.

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--specifications-dots` | module CSS (лидеры) |

Не задавайте `--specifications-dots` на родителе.

### className

`max-w-*`, отступы секции.

## API

### Specifications

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| `children` | `Specifications.Item` |
| … | `HTMLAttributes<HTMLDivElement>` |

### Specifications.Item

| Prop | Тип |
| --- | --- |
| `children` | Term, Separator, Value |

### Specifications.Item.Term / Separator / Value

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode` |
| HTML attrs | для соответствующего элемента |

## Accessibility

- Термин и значение связаны визуально в одной строке; при озвучивании порядок DOM: Term → Value.
- Не используйте только цвет значения для статуса — добавьте текст.
- Заголовок секции — отдельный heading (`Typography`), не путать с Term.
- Separator визуальный: не полагайтесь на точки-лидеры как на единственный разделитель для AT.
- Длинные Term переносятся в module CSS; не сжимайте колонку родительским `flex` без `min-w-0`.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--specifications-dots' as string]: 'none' }}>
  <Specifications />
</div>
```

### Good

```tsx
<Specifications className="max-w-lg" />
```

### Bad

```tsx
<table>
  <tr>
    <td>Вес</td>
    <td>1 кг</td>
  </tr>
</table>
```

### Good

```tsx
<Specifications.Item>…</Specifications.Item>
```