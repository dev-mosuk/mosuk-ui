---
name: exports
description: >-
  Creates index.ts public API with Object.assign compound and export namespace types.
  Use when adding or changing feature exports or package subpaths.
---

# exports

Rule: `.cursor/rules/exports.mdc`

## Checklist

```
- [ ] {Feature}/index.ts — единственная public entry
- [ ] Object.assign(Component, { Sub: SubComponent }) (+ ENUMS при need)
- [ ] Типы namespace — из types/{Feature}.types.ts (canonical)
- [ ] export namespace {Name} { export type Props; export namespace Sub { … } }
- [ ] Feature `{Name}Skeleton` не экспортируем
- [ ] Subpath: @mosuk/ui/components/{Feature} (legacy kebab без переименования)
- [ ] index.ts подхватится в dist exports при следующем build (не запускать build в этом скилле)
```

## Template (новый — TextEditor)

Полный файл — `src/components/TextEditor/index.ts`. Сокращённо:

```ts
export const TextEditor = Object.assign(Component, {
  Content: TextEditorContent,
  ENUMS: { Variant: TextEditorVariant },
});

export { useTextEditor, useTextEditorState };

export namespace TextEditor {
  export type Props = TextEditorProps;
  export namespace Content {
    export type Props = TextEditorContentProps;
  }
}

export namespace useTextEditor {
  export type Props = UseTextEditorProps;
}
```

Импорты: `components/TextEditor`, `types/TextEditor.types`, `enums/`, `hooks/` — см. exports.mdc.

## Template (legacy — InputOtp)

```ts
export const InputOtp = Object.assign(Component, { Input: InputOtpInput });
```

Полный файл — `src/components/input-otp/index.ts`.

## Deep compound

Новый код: `components/{Feature}{Part}.tsx` + nested `Object.assign` в `index.ts`. Legacy эталон — `src/components/popover/index.ts`.

## Эталоны

- Canonical compound + hooks on index: `src/components/TextEditor/index.ts`
- Legacy simple compound: `src/components/input-otp/index.ts`
- Legacy deep compound: `src/components/popover/index.ts`
- Provider: `src/providers/toasts/index.ts`