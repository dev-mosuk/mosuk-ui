'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsSkillsClient() {
  return (
    <AgentsDocPage
      title='Agent Skills'
      description='Короткий маршрут для агента: catalog → guide → docs → код.'
      sections={[
        {
          id: 'route',
          heading: 'Маршрут',
          body: '1) list_components / get_component. 2) get_component_guide(kind, slug). 3) get_component_docs. 4) Пиши import только из @mosuk/ui/{kind}/{slug}.',
        },
        {
          id: 'local',
          heading: 'Без MCP',
          body: 'В node_modules/@mosuk/ui открой AGENTS.md и docs/. На docs-сайте эталоны страниц — только оболочка; source demos в kit .partials/demo.',
        },
      ]}
    />
  );
}
