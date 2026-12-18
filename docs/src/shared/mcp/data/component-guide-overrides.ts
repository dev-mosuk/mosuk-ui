import type { CatalogKind } from '@/shared/mcp/data/catalog';

export type GuideOverrideKey = `${CatalogKind}/${string}`;

/** Полная замена markdown guide (после генерации или вместо). */
export const componentGuideOverrides: Partial<Record<GuideOverrideKey, string>> =
  {
    'components/button': `# Button — agent guide

## Назначение

Запуск действия: submit, CTA, вторичное действие. Host уже содержит типографику, gap и размер иконки — не собирать подпись через Typography.

## Import

\`\`\`ts
import { Button } from 'mosuk-ui/components/Button';
\`\`\`

## Анатомия

\`\`\`tsx
<Button variant="primary" size={8}>
  <Icon strokeWidth={2} />
  Подпись
</Button>
\`\`\`

## Как собрать (агент)

1. \`get_component_docs\` kind \`components\` slug \`button\` — Props и Example.
2. Задай \`variant\`, \`size\`, \`format\`, \`press\`, \`isDisabled\` на host, не на children.
3. Children: lucide + строка. Один вызов onClick/onPress по контракту feature.
4. Скелетон загрузки — \`isLoading\` на Button, не свой pulse-div.

## Встроенные стили / children

См. **COMPOSITION.md** § Button и § Tiers (Tier 1). Кратко: **не** Typography внутри; **не** \`shrink-0\` / \`size-*\` на svg; цвет через \`variant\`, не \`text-zinc-*\` на host.

### Bad

\`\`\`tsx
<Button variant="ghost" size={8} className="text-zinc-400">
  <Plus strokeWidth={2} className="shrink-0" />
  <Typography type="p4" className="truncate text-inherit">
    Добавить «{label}»
  </Typography>
</Button>
\`\`\`

### Good

\`\`\`tsx
<Button variant="ghost" size={8} onClick={onAdd}>
  <Plus strokeWidth={2} />
  Добавить «{label}»
</Button>
\`\`\`

## Пример

Полный Example — \`get_component_docs\`.

## Anti-patterns

- Typography как подпись кнопки
- Utility-цвет текста поверх \`variant\`
- Копия kit button в \`src/\` через className-only div
- \`disabled\` вместо \`isDisabled\`

## Соседи

- \`button-group\` — группа кнопок
- \`chip\` — тот же children-контракт, меньший default size
- \`toggle\` / \`segment\` / \`tabs\` — \`*.Button\` рендерит Button внутри
`,
  };

export function guideOverrideKey(
  kind: CatalogKind,
  slug: string,
): GuideOverrideKey {
  return `${kind}/${slug.toLowerCase()}`;
}

export function getGuideOverride(
  kind: CatalogKind,
  slug: string,
): string | undefined {
  return componentGuideOverrides[guideOverrideKey(kind, slug)];
}