import { MosukUiDocsReadUtility } from '@/lib/docs-read';

export const kitRuleTopics = [
  'all',
  'imports',
  'props',
  'providers',
  'composition',
] as const;

export type KitRuleTopic = (typeof kitRuleTopics)[number];

const rulesByTopic: Record<Exclude<KitRuleTopic, 'all'>, string[]> = {
  imports: [
    'Импорт только @mosuk/ui/{components|blocks|providers|hooks|services|layout}/{feature}.',
    'Не копировать исходники kit в src/ приложения.',
    'Путь не выдумывать: slug брать из list_components.',
    'Если slug нет в каталоге MCP, проверить node_modules/@mosuk/ui: exports в package.json и папки components, blocks, providers, hooks, services, layout.',
    'breadcrumbs — components/Breadcrumbs. HeroSheet — blocks/HeroSheet (legacy kebab deprecated).',
  ],
  props: [
    'Публичные булевы props: is* / has* / can*.',
    'Не подменять их DOM-пропами disabled, open, checked в публичном API.',
    'Uncontrolled: default*. Callbacks: on*Change.',
    'Варианты — enum, не boolean isPrimary.',
    'Порядок публичных props: данные → is*/has*/can* → default* → on* → className.',
    'className передавать последним. Классы собирать через classnames, не через cn и не через cva.',
  ],
  providers: [
    'Глобальное состояние kit: *Provider в root layout, use* внутри дерева, *Service снаружи дерева.',
    'Внутренний contexts/ пакета в приложение не импортировать.',
    'Leaf UI — @mosuk/ui/components/{slug}. Блоки — @mosuk/ui/blocks/{slug}. Layout — @mosuk/ui/layout/{slug}.',
    'Скелетон — @mosuk/ui/components/Skeleton.',
  ],
  composition: [
    'Перед импортом feature: get_component_guide(kind, slug).',
    'Полный контракт children: get_docs COMPOSITION.md.',
    'Tier 1: button, chip — icon + text children, без Typography; no shrink-0 on svg.',
    'Tier 2: Toggle.Button, Segment.Button, Tabs.Header.Item, Empty.Button — children как у Button.',
    'Токены: get_docs DESIGN.md; CSS vars фичи — get_component_styles / overview § Styling.',
  ],
};

export function getKitRules(topic: KitRuleTopic = 'all'): {
  topic: KitRuleTopic;
  rules: string[];
} {
  const rules =
    topic === 'all' ? Object.values(rulesByTopic).flat() : rulesByTopic[topic];

  return { topic, rules };
}

const examplesByTopic: Record<Exclude<KitRuleTopic, 'all'>, string> = {
  imports: [
    '```ts',
    "import { Button } from '@mosuk/ui/components/Button';",
    '```',
  ].join('\n'),
  props: [
    '```tsx',
    '<Button variant="primary" isDisabled onPress={onSave} className={className} />',
    '```',
  ].join('\n'),
  providers: '',
  composition: [
    '```tsx',
    '<Button variant="ghost" size={8} onClick={onAdd}>',
    '  <Plus strokeWidth={2} />',
    '  Добавить',
    '</Button>',
    '```',
  ].join('\n'),
};

export function kitRulesMarkdown(topic: KitRuleTopic = 'all'): string {
  const { rules } = getKitRules(topic);
  const topics =
    topic === 'all' ? kitRuleTopics.filter((item) => item !== 'all') : [topic];
  const examples = topics
    .map((item) => examplesByTopic[item])
    .filter((example) => example.length > 0);

  const lines = [
    '# @mosuk/ui',
    '',
    'Контракт библиотеки. Куда класть экран в приложении, этот текст не описывает.',
    '',
    ...rules.map((rule) => `- ${rule}`),
    '',
    ...examples.flatMap((example) => [example, '']),
    'Каталог, markdown, исходники, стили и тема: MCP `@mosuk/ui-mcp`.',
  ];

  if (topic === 'all') {
    lines.push('', canonAppendix());
  }

  return lines.join('\n').trim();
}

function canonAppendix(): string {
  const agents = MosukUiDocsReadUtility.rootFile('AGENTS.md');
  const design = MosukUiDocsReadUtility.rootFile('DESIGN.md');
  const composition = MosukUiDocsReadUtility.rootFile('COMPOSITION.md');

  return [agents, design, composition]
    .filter((text): text is string => Boolean(text))
    .join('\n\n');
}
