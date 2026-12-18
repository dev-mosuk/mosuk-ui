# SliderCell — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/SliderCell';
```

## Анатомия

```tsx
import { CellSlider } from 'mosuk-ui/components/SliderCell';

<CellSlider>
  <CellSlider.Label />
  <CellSlider.Value />
  <CellSlider.Track>
    <CellSlider.Indicator />
    <CellSlider.Thumb />
  </CellSlider.Track>
</CellSlider>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `slider-cell` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { CellSlider } from 'mosuk-ui/components/SliderCell';

export default function Example() {
  return (
    <CellSlider defaultValue={55} className={classNames('w-72')}>
      <CellSlider.Label>Яркость</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
    </CellSlider>
  );
}
```

## Anti-patterns

- Typography внутри кнопки
- shrink-0 на каждой иконке
- text-zinc-* вместо variant
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/slider` → `mosuk-ui/components/slider`
