import { mosukUiContentDir } from '@/shared/mcp/content/directory';
import { McpContentReadUtility } from '@/shared/mcp/lib/content-read';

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
    'Импорт только mosuk-ui/{components|blocks|providers|hooks|services}/{feature}.',
    'Не копировать исходники kit в src/ приложения.',
    'Путь не выдумывать: slug брать из list_components.',
    'Если slug нет в каталоге MCP, проверить node_modules/mosuk-ui проекта: exports в package.json и папки components, blocks, providers, hooks, services. Импорт брать оттуда.',
    'breadcrumbs — components/breadcrumbs, не blocks/breadcrumbs. HeroSheet — blocks/HeroSheet (legacy kebab blocks/hero-sheet deprecated).',
  ],
  props: [
    'Публичные булевы props: is* / has* / can*.',
    'Не подменять их DOM-пропами disabled, open, checked в публичном API.',
    'Uncontrolled: default*. Callbacks: on*Change.',
    'Варианты — enum, не boolean isPrimary.',
    'Порядок публичных props: данные → is*/has*/can* → default* → on* → className. Не сыпать в случайном порядке.',
    'className передавать последним. Классы собирать через classnames, не через cn и не через cva.',
  ],
  providers: [
    'Глобальное состояние kit: *Provider в root layout, use* внутри дерева, *Service снаружи дерева.',
    'Внутренний contexts/ пакета в приложение не импортировать. Публичный путь — mosuk-ui/providers/{feature} и mosuk-ui/hooks/{feature}.',
    'В исходниках пакета context — соседняя иерархия, не папка внутри providers/. Новое не класть в providers/context/.',
    'Leaf UI импортировать из mosuk-ui/components/{slug}.',
    'Составной блок, если он есть в каталоге blocks, импортировать из mosuk-ui/blocks/{slug}.',
    'Скелетон брать из mosuk-ui/components/skeleton, не рисовать свой на каждый виджет.',
  ],
  composition: [
    'Перед импортом feature: get_component_guide(kind, slug) — не собирать UI без guide-карточки.',
    'Полный контракт children и встроенных стилей: get_docs COMPOSITION.md (composition.md).',
    'Tier 1: button, chip — flex, font-size от size, & :where(svg); children: иконка + строка, без Typography.',
    'Tier 2: Toggle.Button, Segment.Button, Tabs.Header.Item, Empty.Button — внутри Button; children как у Button.',
    'Не на svg в action-host: shrink-0, size-*, w-*, h-*. Цвет через variant, не text-zinc-* на host.',
    'Typography — текст страницы снаружи actions. Link.Icon для иконки в ссылке. Input без Typography внутри.',
    'Перед Tailwind на kit: get_component_docs + overview § Styling; Example: get_component_docs.',
    'Анатомия compound: get_component_docs. Слоты не заменять плоскими div.',
    'Токены: get_docs DESIGN.md; CSS vars фичи — dist/docs overview § Styling.',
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
    "import { Button } from 'mosuk-ui/components/Button';",
    '```',
  ].join('\n'),
  props: [
    '```tsx',
    '<Button variant="primary" isDisabled onPress={onSave} className={className} />',
    '```',
    '',
    'Публичный prop — `isDisabled`, не `disabled`. Порядок: данные / variant → флаги → on* → className.',
  ].join('\n'),
  providers: '',
  composition: [
    'Good (Button):',
    '```tsx',
    '<Button variant="ghost" size={8} onClick={onAdd}>',
    '  <Plus strokeWidth={2} />',
    '  Добавить «{label}»',
    '</Button>',
    '```',
    '',
    'Bad: Typography или shrink-0 на иконке внутри Button — см. COMPOSITION.md § Button.',
    '',
    'Chip: те же children, что Button.',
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
    '# mosuk-ui',
    '',
    'Контракт библиотеки. Куда класть экран в приложении, этот текст не описывает.',
    '',
    'В plan mode не описывай фичу только словами. Для каждой ключевой фичи kit приведи импорт и короткую анатомию. Состав слотов бери из get_component_docs.',
    '',
    ...rules.map((rule) => `- ${rule}`),
    '',
    ...examples.flatMap((example) => [example, '']),
    'Каталог, markdown, исходники, стили и тема: MCP `mosuk-ui`.',
    'Анатомия, пример и props конкретной фичи: `get_component_docs`.',
  ];

  if (topic === 'all') {
    lines.push('', thisCanon());
  }

  return lines.join('\n').trim();
}

function thisCanon(): string {
  const dir = mosukUiContentDir();
  const agents = McpContentReadUtility.index(dir, 'agents');
  const design = McpContentReadUtility.index(dir, 'design');
  const composition = McpContentReadUtility.index(dir, 'composition');

  return [agents, design, composition]
    .filter((text): text is string => Boolean(text))
    .join('\n\n');
}
