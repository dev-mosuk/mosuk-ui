'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CheckCircle, ShoppingBag } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { useState } from 'react';

type PageButtonMainProps = {
  code: string;
};

export default function PageButtonMain(props: PageButtonMainProps) {
  // 0. Состояние
  const [inCart, setInCart] = useState(false);
  const Icon = inCart ? CheckCircle : ShoppingBag;

  const handleAddToCart = () => {
    setInCart(true);
    setTimeout(() => setInCart(false), 2000);
  };

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='button' className='scroll-mt-14'>
        Button
      </Typography>

      <Demo>
        <Demo.Preview
          className={classNames('flex items-center justify-center gap-2', 'h-48')}
        >
          <Button
            size={8}
            variant={inCart ? 'secondary' : 'primary'}
            press='scale'
            onClick={handleAddToCart}
          >
            <Icon strokeWidth={2} />
            {inCart ? 'В корзине' : 'В корзину'}
          </Button>
        </Demo.Preview>
        <Demo.Code language='tsx' code={props.code} />
      </Demo>
    </Section>
  );
}
