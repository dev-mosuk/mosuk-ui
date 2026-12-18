'use client';

import PageTbankTerminalContent from '@/app/blocks/TBankTerminal/content/PageTbankTerminalContent';
import classNames from 'classnames';

type PageTbankTerminalClientProps = {
  mainDemoCode: string;
};

export default function PageTbankTerminalClient(props: PageTbankTerminalClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTbankTerminalContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
