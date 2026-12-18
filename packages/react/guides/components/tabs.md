# Tabs — agent guide

## Назначение

Локальные вкладки: `Tabs.Header` + `Tabs.Content`, индикатор `Tabs.Header.Indicator`.

## Import

```ts
import { Tabs } from '@mosuk/ui/components/Tabs';
```

## Анатомия

```tsx
<Tabs defaultValue="a">
  <Tabs.Header>
    <Tabs.Header.Indicator />
    <Tabs.Header.Item value="a">Label</Tabs.Header.Item>
  </Tabs.Header>
  <Tabs.Content>
    <Tabs.Content.Item value="a">Panel</Tabs.Content.Item>
  </Tabs.Content>
</Tabs>
```

## Как собрать (агент)

1. `get_component_docs` slug `tabs` — полное дерево compound.
2. `value` на Item совпадает с `Content.Item`.
3. Подпись вкладки — текст/иконка в Item (как Button), без Typography внутри Item.
4. `variant`, `orientation`, `size` на `Tabs`; не `--tabs-header-bg` на wrapper.

## Встроенные стили

Props `variant`, `orientation`, `Tabs.Content` `isShadow` / `variant`.

### Bad

```tsx
<div className="[--tabs-header-bg:white]">
  <Tabs>...</Tabs>
</div>
```

### Good

```tsx
<Tabs variant="secondary">...</Tabs>
```

## Anti-patterns

- Typography внутри `Tabs.Header.Item`
- Панель без `Tabs.Content.Item`
- Свой tablist div вместо Header

## Соседи

- `stepper` — упорядоченные шаги
- `segment` — переключатель без панелей