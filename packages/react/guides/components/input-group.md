# InputGroup — agent guide

## Import

```ts
import { InputGroup } from '@mosuk/ui/components/InputGroup';
```

Legacy (deprecated): `@mosuk/ui/components/input-group` — prefer PascalCase path.

## Назначение

См. `packages/react/src/components/InputGroup/docs/overview.md` (раздел «Когда использовать»).

## Workflow

1. `get_component_docs` kind `components` slug `input-group`.
2. Props и CSS — только из overview; родитель **не** задаёт внутренние `--*`.
3. Demo fences: только `@mosuk/ui/...` imports.

## Стилизация

- `variant`, `size`, `isDanger`, `isDisabled` вместо самодельных классов.
- `className` layout-only.
- Запрещено: `--input-bg`, `--file-bg`, `--input-otp-size` на wrapper.

## Anti-patterns

- `Typography` внутри Input/Textarea value.
- Выдуманные compound-слоты не из index.ts.
- `disabled` вместо `isDisabled` где есть `is*`.

## Пример

Фрагмент из `demo/main.md`; полный код — get_component_docs.

## Документация в репозитории

- Overview: `packages/react/src/components/<Feature>/docs/overview.md` (русский, CSS variables, API).
- Demo: `demo/main.md` и `demo/*.md` — один tsx fence, импорты `@mosuk/ui/components/<Feature>`.

## Проверка перед PR

- Нет `Typography` внутри Input/Textarea как value.
- Нет parent-level `--input-*` / `--file-*` / `--input-otp-*`.
- Boolean flags — `isDisabled`, не `disabled`.
