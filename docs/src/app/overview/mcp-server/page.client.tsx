'use client';

import PageMcpServerContent from '@/app/overview/mcp-server/content/PageMcpServerContent';
import classNames from 'classnames';

export default function PageMcpServerClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageMcpServerContent />
    </section>
  );
}
