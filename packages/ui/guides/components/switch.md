# Switch — agent guide

## Назначение

Мгновенный on/off. Дети: только `Switch.Thumb` (иконки в Thumb по дизайну). Подпись снаружи.

## Import

```ts
import { Switch } from '@mosuk/ui/components/Switch';
```

## Анатомия

```tsx
<Switch isSelected={on} onChange={setOn} variant="primary">
  <Switch.Thumb />
</Switch>
```

## Как собрать (агент)

1. `get_component_docs` slug `switch`.
2. `size`, `variant`, `isInvalid` на корне.
3. Не кнопка с текстом — отдельный label.

## Стили

`--switch-track-on`, `--switch-size-prop` задаёт kit. **Не** трогать `--switch-*` на wrapper.

## Bad

```tsx
<Switch style={{ ['--switch-track-on' as string]: 'green' }}>On</Switch>
```

## Good

```tsx
<label className="flex items-center gap-2">
  <Switch id="n" isSelected={on} onChange={setOn}><Switch.Thumb /></Switch>
  Уведомления
</label>
```

## Anti-patterns

- Текстовые children вместо Thumb
- Checkbox для мгновенных настроек
- Parent `--switch-track-on`