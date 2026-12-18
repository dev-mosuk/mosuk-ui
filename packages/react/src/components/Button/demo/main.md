```tsx
'use client';

import { CheckCircle, ShoppingBag } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { useState } from 'react';

export default function Example() {
  const [inCart, setInCart] = useState(false);
  const Icon = inCart ? CheckCircle : ShoppingBag;

  const handleAddToCart = () => {
    setInCart(true);
    setTimeout(() => setInCart(false), 2000);
  };

  return (
    <Button
      size={8}
      variant={inCart ? 'secondary' : 'primary'}
      press='scale'
      onClick={handleAddToCart}
    >
      <Icon strokeWidth={2} />
      {inCart ? 'В корзине' : 'В корзину'}
    </Button>
  );
}
```
