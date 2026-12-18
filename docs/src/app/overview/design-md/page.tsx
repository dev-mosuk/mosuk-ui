import PageAgentsDesignMdClient from '@/app/overview/design-md/page.client';

export async function generateMetadata() {
  return {
    title: `DESIGN.md`,
    description: `Дизайн-контракт @mosuk/ui для агентов.`,
  };
}

export default function PageAgentsDesignMd() {
  return <PageAgentsDesignMdClient />;
}
