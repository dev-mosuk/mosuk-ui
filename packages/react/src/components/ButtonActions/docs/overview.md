# ButtonActions

Панель действий в форме, диалоге или sticky-footer: выравнивает ряд `Button` по оси и краю. По умолчанию `as='nav'` с flex-gap из kit-токена.

Импорт: `import { ButtonActions } from '@mosuk/ui/components/ButtonActions';`  
Legacy (deprecated): `@mosuk/ui/components/button-actions`.

## Когда использовать

- Две и более кнопки «Отмена / Сохранить», «Назад / Далее» в одной строке или колонке.
- Нужно `align='justify'` для растягивания primary/secondary по краям.
- Блокировка всей панели (`isDisabled`) без обхода каждого `Button`.

Не заменяет `ButtonGroup` (слитые toggle-кнопки с общим variant).

## Anatomy

```tsx
<ButtonActions>
  {children}
</ButtonActions>
```

## Usage

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export function FormFooter({ onCancel, onSave }: { onCancel: () => void; onSave: () => void }) {
  return (
    <ButtonActions orientation="horizontal" align="end" className="w-full gap-2">
      <Button size={8} variant="ghost" onClick={onCancel}>
        Отмена
      </Button>
      <Button size={8} variant="primary" type="submit" onClick={onSave}>
        Сохранить
      </Button>
    </ButtonActions>
  );
}
```

## Examples

### Выравнивание по концу (default `align='end'`)

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export function EndAligned() {
  return (
    <ButtonActions className="w-full">
      <Button variant="ghost">Отмена</Button>
      <Button variant="primary">Сохранить</Button>
    </ButtonActions>
  );
}
```

### Вертикальный стек

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export function VerticalActions() {
  return (
    <ButtonActions orientation="vertical" align="stretch" className="w-64">
      <Button className="w-full">Продолжить</Button>
      <Button variant="ghost" className="w-full">
        Пропустить
      </Button>
    </ButtonActions>
  );
}
```

### Justify между краями

```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export function Justified() {
  return (
    <ButtonActions align="justify" className="w-full">
      <Button variant="ghost">Назад</Button>
      <Button variant="primary">Далее</Button>
    </ButtonActions>
  );
}
```

## Styling

### Props вместо самодельных классов

`orientation` и `align` управляют flex; не дублируйте `justify-end` / `flex-col` если достаточно props.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-orientation` | `orientation` |
| `data-align` | `align` |
| `data-disabled` | `isDisabled` |

### CSS variables

| Переменная | Где объявлена | Кто задаёт |
| --- | --- | --- |
| `--button-actions-gap` | `styles.module.css` `:root` | kit (default `2 * spacing`) |
| `--button-actions-orientation` | `utilities.css` | `@utility button-actions-orientation-*` |
| `--button-actions-align` | `utilities.css` | `@utility button-actions-align-*` |

Переменные не переопределяют на wrapper вокруг панели — только props или `className` для ширины/gap снаружи контракта.

### className

`w-full`, дополнительный `gap-*` при необходимости (preview на сайте доки использует `gap-2` поверх kit gap).

## API

### ButtonActions

| Prop | Тип |
| --- | --- |
| `as` | `C` (default `'nav'`) |
| `ref` | `Ref<any>` |
| `orientation` | `'horizontal' \| 'vertical'` (default `'horizontal'`) |
| `align` | `'start' \| 'center' \| 'end' \| 'justify'` (default `'end'`) |
| `isDisabled` | `boolean` (default `false`) |
| `style` | `CSSProperties` |
| `className` | `string` |
| `children` | `ReactNode` |

Плюс атрибуты элемента `as`, кроме коллизий (`align` зарезервирован).

## Accessibility

- При `isDisabled`: `aria-disabled` на host и `pointer-events: none`.
- Семантика `nav` по умолчанию; для футера формы допустим `as='div'` если нет навигации.
- Подписи и порядок фокуса — у дочерних `Button`.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--button-actions-gap' as string]: '32px' }}>
  <ButtonActions>
    <Button>Сохранить</Button>
  </ButtonActions>
</div>
```

### Good

```tsx
<ButtonActions className="w-full gap-3">
  <Button>Сохранить</Button>
</ButtonActions>
```

### Bad

```tsx
<ButtonActions>
  <div className="flex gap-2">
    <Button>A</Button>
    <Button>B</Button>
  </div>
</ButtonActions>
```

### Good

```tsx
<ButtonActions>
  <Button>A</Button>
  <Button>B</Button>
</ButtonActions>
```