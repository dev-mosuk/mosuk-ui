# Chip

Компактный action-host: фильтры, теги с действием, иконные переключатели. Типографика и размер иконки встроены — children: иконка lucide + строка.

Импорт: `import { Chip } from '@mosuk/ui/components/Chip';`  
Legacy (deprecated): `@mosuk/ui/components/chip`.

## Когда использовать

- Фильтры, статусы с кликом, pill-кнопки меньше основного `Button`.
- Выбор из набора (с `isActive`) или одноразовое действие (`onClick`).
- Иконка без текста через `format='icon'` и `aria-label`.

Для крупных CTA и submit формы — `Button`. Для навигации — `Link`.

## Anatomy

```tsx
<Chip>{children}</Chip>
```

## Usage

По умолчанию `size={6}`, `variant='primary'`, `color='accent'`, `format='button'`.

```tsx
import { X } from 'lucide-react';
import { Chip } from '@mosuk/ui/components/Chip';

export function ActiveFilter({ onClear }: { onClear: () => void }) {
  return (
    <Chip size={6} variant="secondary" color="default" isActive onClick={onClear}>
      <X strokeWidth={2} />
      Категория
    </Chip>
  );
}
```

## Examples

### Варианты и цвет

```tsx
import { Chip } from '@mosuk/ui/components/Chip';

export function ChipRow() {
  return (
    <>
      <Chip>Accent</Chip>
      <Chip variant="secondary" color="success">
        Успех
      </Chip>
      <Chip variant="tertiary" color="warning">
        Внимание
      </Chip>
      <Chip variant="ghost" color="danger">
        Ошибка
      </Chip>
    </>
  );
}
```

### Иконка без подписи

```tsx
import { Filter } from 'lucide-react';
import { Chip } from '@mosuk/ui/components/Chip';

export function FilterIcon({ onOpen }: { onOpen: () => void }) {
  return (
    <Chip format="icon" variant="ghost" aria-label="Фильтры" onClick={onOpen}>
      <Filter strokeWidth={2} />
    </Chip>
  );
}
```

### Загрузка и disabled

```tsx
import { Chip } from '@mosuk/ui/components/Chip';

export function SavingChip({ isSaving }: { isSaving: boolean }) {
  return (
    <Chip isLoading={isSaving} isDisabled={isSaving} type="button">
      Сохранить фильтр
    </Chip>
  );
}
```

## Styling

### Props вместо классов

Высота — `size`, палитра — `variant` + `color`, форма — `format`. Не дублируйте `bg-*` / `text-*` на host.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-variant` | `variant` |
| `data-color` | `color` |
| `data-size` | `size` |
| `data-format` | `format` |
| `data-disabled` | `isDisabled` |
| `data-loading` | `isLoading` |
| `data-active` | `isActive` |
| `data-animation` | `animation` |

### CSS variables

Не задавайте на родителе. Палитра через `--chip-fill`, `--chip-soft`, `--chip-ink` и т.д. выставляется kit по `data-variant` / `data-color`.

| Переменная | Кто задаёт |
| --- | --- |
| `--chip-size-prop` | prop `size` → inline `style` |
| `--chip-size` | `@utility chip-size-*` |
| `--chip-variant`, `--chip-color`, `--chip-format`, `--chip-animation` | utilities |
| `--chip-bg`, `--chip-color` (текст) | module CSS по data-* |
| `--chip-fill`, `--chip-on-fill`, `--chip-soft`, `--chip-on-soft`, `--chip-ink`, `--chip-neutral` | module CSS по color |
| `--chip-radius` | module CSS |

### className

Только layout (`ml-auto`, `w-full` в сетке).

## API

### Chip

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'span'`) |
| `ref` | `Ref<any>` |
| `size` | `number` (default `6`) |
| `format` | `'button' \| 'icon'` (default `'button'`) |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'ghost'` (default `'primary'`) |
| `color` | `'accent' \| 'default' \| 'success' \| 'warning' \| 'danger'` (default `'accent'`) |
| `animation` | `'none' \| 'shimmer'` (default `'none'`) |
| `type` | `'button' \| 'submit' \| 'reset'` (default `'button'`, при `as='button'`) |
| `isDisabled` | `boolean` |
| `isLoading` | `boolean` |
| `isActive` | `boolean` |
| `style` | `CSSProperties` |
| `className` | `string` |
| `children` | `ReactNode` |

Плюс атрибуты `as`, кроме коллизий (`disabled`, `type`, `color`).

## Accessibility

- Для кликабельного chip используйте `as='button'` или корректный интерактивный `as` с обработчиками.
- `isDisabled` / `isLoading`: нативный `disabled` при `as='button'`, иначе `aria-disabled`.
- `format='icon'`: обязателен `aria-label` или скрытый текст.
- Не оборачивайте подпись в `Typography`.

## Anti-patterns

### Bad

```tsx
<Chip className="text-zinc-500 bg-zinc-100">
  <Typography type="p5">Метка</Typography>
</Chip>
```

### Good

```tsx
<Chip variant="secondary" color="default">
  Метка
</Chip>
```

### Bad

```tsx
<div style={{ ['--chip-fill' as string]: '#000' }}>
  <Chip>Свой цвет</Chip>
</div>
```

### Good

```tsx
<Chip color="default" variant="primary">
  Метка
</Chip>
```