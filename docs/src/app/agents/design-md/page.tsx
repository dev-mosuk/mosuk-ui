import PageAgentsDesignMdClient from '@/app/agents/design-md/page.client';

export async function generateMetadata() {
  return {
    title: `DESIGN.md`,
    description: `Дизайн-контракт mosuk-ui для агентов.`,
  };
}

export default function PageAgentsDesignMd() {
  return <PageAgentsDesignMdClient />;
}
