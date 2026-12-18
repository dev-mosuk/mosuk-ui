# Toast — agent guide

## Назначение

Уведомление: `Toast` root, `Toast.Item`, часто через `toastsService.custom`.

## Import

```ts
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';
```

## Анатомия

```tsx
<Toast>
  <Toast.Item toast={{ type: 'success', title: 'Готово', description: '…' }} />
</Toast>
```

## Как собрать (агент)

1. `get_component_docs` slug `toast`.
2. `isOpen` / `isDisabled`, не `open` / `disabled`.
3. `Toast.Close` для кастомного layout с aria-label.

### Bad

```tsx
<Toast open disabled />
```

### Good

```tsx
<Toast isOpen isDisabled />
```

## Anti-patterns

- `--toast-bg` на внешнем viewport div
- Только цвет без title/description

## Соседи

- `services/Toasts` — очередь