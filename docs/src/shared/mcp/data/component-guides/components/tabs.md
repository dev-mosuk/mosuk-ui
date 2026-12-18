# Tabs — agent guide

## Назначение

Шаги, табы, сегменты — переключение контекста; active state через props kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Tabs';
```

## Анатомия

```tsx
import { Tabs } from 'mosuk-ui/components/Tabs';

<Tabs>
  <Tabs.Header>
    <Tabs.Header.Indicator />
    <Tabs.Header.Item />
  </Tabs.Header>
  <Tabs.Content>
    <Tabs.Content.Item />
  </Tabs.Content>
</Tabs>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `tabs` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

См. **COMPOSITION.md** (Tier 1–2). Host задаёт font-size и svg; не Typography внутри action-host.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Tabs } from 'mosuk-ui/components/Tabs';
import { Typography } from 'mosuk-ui/components/Typography';

export default function Example() {
  return (
    <Tabs defaultValue='overview'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='overview'>Обзор</Tabs.Header.Item>
        <Tabs.Header.Item value='api'>API</Tabs.Header.Item>
        <Tabs.Header.Item value='settings'>Настройки</Tabs.Header.Item>
      </Tabs.Header>

      <Tabs.Content isShadow>
        <Tabs.Content.Item value='overview'>
          <Typography color='tertiary' type='p3'>
            Краткое описание компонента.
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='api'>
          <Typography color='tertiary' type='p3'>
            Таблица пропсов и слотов.
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='settings'>
          <Typography color='tertiary' type='p3'>
            Параметры отображения.
          </Typography>
        </Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/segment` → `mosuk-ui/components/segment`
