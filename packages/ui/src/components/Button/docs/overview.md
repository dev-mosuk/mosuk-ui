# Button

Кнопка запускает одно действие: submit формы, подтверждение шага, CTA вроде «В корзину». Host уже задаёт типографику, gap и размер иконки.

Импорт: `import { Button } from '@mosuk/ui/components/Button';`  
Legacy (deprecated): `@mosuk/ui/components/button`.

## Когда использовать

- Нужен явный affordance «нажми» с вариантом заливки (`variant`) и размером (`size`).
- Действие в форме (`type='submit'` / `type='reset'`) или вне формы (`type='button'`).
- Иконка + текст без обёртки в `Typography`; для ссылок — `as={Link}` с теми же стилями.

Не используйте Button как обёртку layout-only: для карточек и кликабельных блоков без вида кнопки — `Action`.

## Anatomy

Дерево из публичного API (`index.ts`):

```tsx
<Button>{children}</Button>
```

## Usage

Базовый контракт: `size`, `variant`, children (иконка lucide + строка). Состояния — `isDisabled`, `isLoading`, `isActive`.

```tsx
import { Plus } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';

export function AddItem({ onAdd }: { onAdd: () => void }) {
  return (
    <Button size={8} variant="primary" press="scale" type="button" onClick={onAdd}>
      <Plus strokeWidth={2} />
      Добавить
    </Button>
  );
}
```

## Examples

### Варианты оформления

```tsx
import { Button } from '@mosuk/ui/components/Button';

export function VariantRow() {
  return (
  <>
    <Button size={8} variant="primary">Primary</Button>
    <Button size={8} variant="outline">Outline</Button>
    <Button size={8} variant="ghost">Ghost</Button>
  </>
  );
}
```

### Квадрат под иконку (`format`)

```tsx
import { Settings } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';

export function IconOnly() {
  return (
    <Button size={8} variant="secondary" format="icon" press="scale" aria-label="Настройки">
      <Settings strokeWidth={2} />
    </Button>
  );
}
```

### Загрузка и блокировка

```tsx
import { Button } from '@mosuk/ui/components/Button';

export function Saving({ isSaving }: { isSaving: boolean }) {
  return (
    <Button
      size={8}
      variant="primary"
      type="submit"
      isLoading={isSaving}
      isDisabled={isSaving}
    >
      Сохранить
    </Button>
  );
}
```

## Styling

### Props вместо самодельных классов

Цвет и фон задаёт `variant`, высоту и типографику — `size`, форму иконки — `format`. Не дублируйте `text-zinc-*`, `bg-primary-*` на host.

### data-*

| Атрибут | Источник | Назначение |
| --- | --- | --- |
| `data-variant` | prop `variant` | Палитра из kit CSS |
| `data-size` | prop `size` | Шаг spacing для высоты |
| `data-format` | prop `format` | `button` \| `icon` |
| `data-press` | prop `press` | Анимация нажатия |
| `data-animation` | prop `animation` | `none` \| `shimmer` |
| `data-disabled` | `isDisabled` | Стили disabled |
| `data-loading` | `isLoading` | Блок клика + shimmer overlay |
| `data-active` | `isActive` или `data-active` с потомка | Hover/active палитра |

### CSS variables

Переменные из `styles/styles.module.css` и `styles/utilities.css` фичи Button. Потребитель **не** задаёт их на родительской обёртке — только props или (редко) `style` на самом `Button`.

| Переменная | Где объявлена | Кто задаёт |
| --- | --- | --- |
| `--button-bg` | `:root` / variant rules в module | kit CSS по `data-variant` |
| `--button-color` | то же | kit CSS |
| `--button-border` | то же | kit CSS |
| `--button-radius` | то же | kit CSS |
| `--button-outline` | то же | kit CSS |
| `--button-shadow` | то же | kit CSS |
| `--button-bg-hover` | то же | kit CSS |
| `--button-color-hover` | то же | kit CSS |
| `--button-border-hover` | то же | kit CSS |
| `--button-size-prop` | `.button` default + inline `style` из `size` | prop `size` на host |
| `--button-size` | `@utility button-size-*` | utility class или наследование |
| `--button-variant` | utilities | tailwind `@utility button-variant-*` |
| `--button-format` | utilities | `@utility button-format-*` |
| `--button-animation` | utilities | `@utility button-animation-*` |
| `--button-press` | utilities | `@utility button-press-*` |
| `--press-inline-size` | используется в press scale | kit пишет в `onPointerDown` на host |
| `--press-x`, `--press-y` | ripple | kit пишет в `onPointerDown` на host |
| `--action-press-scale-inset` | `Action/styles/utilities.css` (глобальный токен kit) | kit, не приложение |

### className

Только layout снаружи сетки: `w-full`, `ml-auto`, позиционирование. Не перекрашивайте host utility-классами вместо `variant`.

## Recipes

- [App shell](https://ui.mosuk.ru/recipes/app-shell) — кнопка collapse sidebar в Resizable. Исходник: `docs/recipes/app-shell.md` (`get_docs`).

## API

Публичная часть: `Button` (`ButtonProps<C>`).

| Prop | Тип |
| --- | --- |
| `as` | `C` (default `'button'`) |
| `ref` | `Ref<any>` |
| `size` | `number` (default `8`) |
| `format` | `'button' \| 'icon'` (default `'button'`) |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'ghost'` (default `'primary'`) |
| `animation` | `'none' \| 'shimmer'` (default `'none'`) |
| `press` | `'none' \| 'scale' \| 'highlight' \| 'ripple' \| false` (default `'none'`) |
| `type` | `'button' \| 'submit' \| 'reset'` (default `'button'`, только при `as='button'`) |
| `isDisabled` | `boolean` |
| `isLoading` | `boolean` (default `false`) |
| `isActive` | `boolean` (default `false`) |
| `style` | `CSSProperties` |
| `className` | `string` |
| `onPointerDown` | `PointerEventHandler<any>` |
| `children` | `ReactNode` |

Плюс атрибуты элемента `as`, кроме коллизий (`className`, `style`, `disabled`, `type`, `onPointerDown`, `children`).

## Accessibility

- При `as='button'`: `disabled` выставляется при `isDisabled` или `isLoading`.
- При другом `as`: `aria-disabled={true}` при блокировке; клавиатура и семантика — у выбранного тега.
- Для `format='icon'` задайте доступное имя (`aria-label` или скрытый текст).
- `prefers-reduced-motion`: press-анимации и shimmer ослабляются в CSS.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--button-bg' as string]: 'red' }}>
  <Button size={8} variant="primary">
    Опасная кастомизация
  </Button>
</div>
```

### Good

```tsx
<Button size={8} variant="primary" press="scale">
  Сохранить
</Button>
```

### Bad

```tsx
<Button size={8} variant="ghost" className="text-zinc-400">
  <Plus strokeWidth={2} className="shrink-0 size-4" />
  <Typography type="p4">Подпись</Typography>
</Button>
```

### Good

```tsx
<Button size={8} variant="ghost" onClick={onAdd}>
  <Plus strokeWidth={2} />
  Подпись
</Button>
```