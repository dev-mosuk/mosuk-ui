```tsx
'use client';

import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function Example() {
  return (
    <TextEditor placeholder='Начните писать...' className='w-full'>
      <TextEditor.Toolbar>
        <TextEditor.ToolbarGroup>
          <TextEditor.ToggleButton command='bold' aria-label='Жирный' />
        </TextEditor.ToolbarGroup>
      </TextEditor.Toolbar>
      <TextEditor.Content />
    </TextEditor>
  );
}
```
