# ButtonGroup

Группа `Button` с общим `variant` / `size` и слитой или отсоединённой (`isDetached`) геометрией. Между кнопками — опциональный `ButtonGroup.Separator`.

Импорт: `import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';`  
Legacy (deprecated): `@mosuk/ui/components/button-group`.

## Когда использовать

- Toolbar выравнивания, zoom, переключатели «вкл/выкл» в одной полосе.
- Нужен единый `variant` на все кнопки с возможностью override на одной.
- Визуально слитые pill-кнопки или detached-капсула с padding.

Не путать с `Toggle` / `Segment` (single selection + indicator). Для «Отмена/Сохранить» — `ButtonActions`.

## Anatomy

```tsx
<ButtonGroup>
  <Button />
  <ButtonGroup.Separator />
</ButtonGroup>
```

## Usage

```tsx
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function AlignToolbar() {
  return (
    <ButtonGroup variant="primary" size={8}>
      <Button>
        <AlignLeft strokeWidth={2} />
        Слева
      </Button>
      <ButtonGroup.Separator />
      <Button>
        <AlignCenter strokeWidth={2} />
        Центр
      </Button>
      <ButtonGroup.Separator />
      <Button>
        <AlignRight strokeWidth={2} />
        Справа
      </Button>
    </ButtonGroup>
  );
}
```

## Examples

### Detached-капсула

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function DetachedGroup() {
  return (
    <ButtonGroup isDetached variant="secondary" size={8}>
      <Button>Один</Button>
      <ButtonGroup.Separator />
      <Button>Два</Button>
    </ButtonGroup>
  );
}
```

### Вертикальная колонка

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function VerticalGroup() {
  return (
    <ButtonGroup orientation="vertical" variant="outline" size={8}>
      <Button>Вверх</Button>
      <ButtonGroup.Separator />
      <Button>Вниз</Button>
    </ButtonGroup>
  );
}
```

### Общий `isDisabled`

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function DisabledGroup() {
  return (
    <ButtonGroup isDisabled variant="primary" size={8}>
      <Button>Недоступно A</Button>
      <Button>Недоступно B</Button>
    </ButtonGroup>
  );
}
```

### Override variant на одной кнопке

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function MixedVariant() {
  return (
    <ButtonGroup variant="ghost" size={8}>
      <Button>Обычная</Button>
      <Button variant="primary">Акцент</Button>
    </ButtonGroup>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant`, `size`, `isDetached`, `orientation` на `ButtonGroup`. Дочерние `Button` получают клонированные props, если не заданы локально.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-orientation` | `orientation` |
| `data-variant` | `variant` |
| `data-size` | `size` |
| `data-detached` | `isDetached` |

`role='group'` на корневом `div`.

### CSS variables

| Переменная | Где объявлена | Кто задаёт |
| --- | --- | --- |
| `--button-group-bg` | `styles.module.css` `:root` / detached+variant | kit CSS |
| `--button-group-color` | module | kit CSS |
| `--button-group-border` | module | kit CSS |
| `--button-group-radius` | module | kit CSS |
| `--button-group-outline` | module | kit CSS |
| `--button-group-shadow` | module | kit CSS |
| `--button-group-size-prop` | `.buttonGroup` + inline из `size` | prop `size` |
| `--button-group-size` | `utilities.css` `@utility button-group-size-*` | utility / prop |
| `--button-group-orientation` | utilities | `@utility button-group-orientation-*` |
| `--button-size` | module | kit: `button-group-size` или `size - 1` если detached |

### className

Внешнее позиционирование группы. Не задавайте `--button-group-bg` на layout-wrapper.

## API

### ButtonGroup

| Prop | Тип |
| --- | --- |
| `size` | `number` (default `8`) |
| `variant` | `Button.Props['variant']` |
| `isDetached` | `boolean` (default `false`) |
| `orientation` | `'horizontal' \| 'vertical'` (default `'horizontal'`) |
| `isDisabled` | `boolean \| undefined` |
| `className` | `string` |
| `children` | `ReactNode` |
| … | `HTMLAttributes<HTMLDivElement>` кроме `children`, `className` |

### ButtonGroup.Separator

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| … | `HTMLAttributes<HTMLSpanElement>` кроме `className`, `children` |

## Accessibility

- `role='group'` на контейнере; подпись группы — `aria-label` / visible label снаружи по необходимости.
- Фокус и disabled — на каждом `Button` (`isDisabled` клонируется с группы).
- Separator не фокусируется (`pointer-events: none`).

## Anti-patterns

### Bad

```tsx
<div style={{ ['--button-group-bg' as string]: '#eee' }}>
  <ButtonGroup variant="primary" size={8}>
    <Button>A</Button>
  </ButtonGroup>
</div>
```

### Good

```tsx
<ButtonGroup isDetached variant="secondary" size={8}>
  <Button>A</Button>
</ButtonGroup>
```

### Bad

```tsx
<ButtonGroup>
  <Toggle.Button value="x">X</Toggle.Button>
</ButtonGroup>
```

### Good

```tsx
<ButtonGroup variant="primary" size={8}>
  <Button>X</Button>
  <Button>Y</Button>
</ButtonGroup>
```