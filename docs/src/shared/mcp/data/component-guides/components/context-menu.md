# ContextMenu — agent guide

## Назначение

Поверх контента: модалка, drawer, popover. Собирай только compound-слоты из Anatomy.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ContextMenu';
```

## Анатомия

```tsx
import { ContextMenu } from 'mosuk-ui/components/ContextMenu';

<ContextMenu>
  <ContextMenu.Open />
  <ContextMenu.Overview>
    <ContextMenu.Overview.Popup>
      <ContextMenu.Separator />
    </ContextMenu.Overview.Popup>
  </ContextMenu.Overview>
</ContextMenu>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `context-menu` — Props и Example.
2. Скопируй дерево из § Анатомия без пропуска Portal/Viewport/Backdrop.
3. Open/Close — kit-триггеры, не свой state-div.
4. `className` на layout шапки/тела, не замена variant popup.

## Встроенные стили / children

Popup/Backdrop стилизует variant feature. Контент Body — Typography снаружи примитивов kit внутри overlay.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { ContextMenu } from 'mosuk-ui/components/ContextMenu';

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenu.Open className='inline-flex h-24 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-current/30 text-sm'>
        Right-click here
      </ContextMenu.Open>
      <ContextMenu.Overview>
        <ContextMenu.Overview.Popup>
          <div className='px-3 py-1.5 text-sm'>Add to Library</div>
          <div className='px-3 py-1.5 text-sm'>Add to Playlist</div>
          <ContextMenu.Separator />
          <div className='px-3 py-1.5 text-sm'>Play Next</div>
          <div className='px-3 py-1.5 text-sm'>Play Last</div>
          <ContextMenu.Separator />
          <div className='px-3 py-1.5 text-sm'>Favorite</div>
          <div className='px-3 py-1.5 text-sm opacity-50'>Share</div>
        </ContextMenu.Overview.Popup>
      </ContextMenu.Overview>
    </ContextMenu>
  );
}
```

## Anti-patterns

- Один div вместо Drawer.Viewport.Popup
- Свой portal без kit
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/popover` → `mosuk-ui/components/popover`
