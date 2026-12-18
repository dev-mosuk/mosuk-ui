# Upload — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Upload';
```

## Анатомия

```tsx
import { Upload } from 'mosuk-ui/components/Upload';

<Upload>
  <Upload.Open />
</Upload>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `upload` — Props и Example.
2. Значение через props feature; validation — снаружи или fieldset.
3. Не Typography внутри input/textarea.
4. `size`, `variant`, `isDisabled` на host поля.

## Встроенные стили / children

Host поля задаёт высоту, placeholder, focus. Без Typography внутри value.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Paperclip } from 'lucide-react';
import { Upload } from 'mosuk-ui/components/Upload';
import { useState } from 'react';

export default function Example() {
  const [fileName, setFileName] = useState('');

  const handleChange = (files: File[]) => {
    const file = files?.[0];

    if (!file) {
      return;
    }

    setFileName(file.name);
  };

  return (
    <>
      <Upload onChange={handleChange} accept='*/*'>
        <Upload.Open
          className={classNames(
            'group/button',
            'button-8',
            'action-fill-white',
            'cursor-pointer',
            'hover:action-fill-primary-100',
          )}
        >
          <Paperclip
            strokeWidth={2}
            className={classNames(
              'text-gray-500',
              'group-hover/button:text-primary-500',
            )}
          />
          <span className={classNames('text-sm', 'font-light')}>
            Прикрепить
          </span>
        </Upload.Open>
      </Upload>

      {fileName ? <span>{fileName}</span> : null}
    </>
  );
}
```

## Anti-patterns

- Typography внутри input
- Дублирование height через size-* utilities
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/file` → `mosuk-ui/components/file`
