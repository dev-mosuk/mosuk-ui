export const PageCodeSampleConstants = {
  tsx: `import { Button } from '@mosuk/ui/components/Button';

export default function Example() {
  return (
    <Button size={8} variant='primary'>
      В корзину
    </Button>
  );
}`,
  css: `.button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 0.75rem;
}`,
  bash: `npm install @mosuk/ui
npx @mosuk/ui init`,
  json: `{
  "name": "example",
  "private": true,
  "dependencies": {
    "@mosuk/ui": "latest"
  }
}`,
  long: `const message = 'Very long line that should wrap when isWrapLongLines is enabled and stay on one line when wrap is off - useful for configs and URLs.';`,
} as const;
