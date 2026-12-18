import { Article } from '@/shared/app/components/Article';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageQuickStartNext() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='next' className='scroll-mt-14'>
          Дальше
        </Typography>
        <Typography variant='tertiary' type='p2'>
          <Link
            href='/overview/handbook/composition'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Composition
          </Link>
          {' · '}
          <Link
            href='/overview/handbook/styling'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Styling
          </Link>
          {' · '}
          <Link
            href='/overview/mcp-server'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            MCP /api/mcp
          </Link>
        </Typography>
      </Article>
    </Section>
  );
}
