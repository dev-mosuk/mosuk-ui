import type { CatalogKind } from '@/shared/mcp/data/catalog';

export type ComponentRole =
  | 'actions'
  | 'overlays'
  | 'forms'
  | 'texts'
  | 'containers'
  | 'collections'
  | 'navigation'
  | 'display'
  | 'data-viz'
  | 'block'
  | 'hook'
  | 'provider'
  | 'service';

export type FeatureRef = {
  kind: CatalogKind;
  slug: string;
};

export type ComponentRoleEntry = {
  kind: CatalogKind;
  slug: string;
  role: ComponentRole;
  compositionTier?: 1 | 2 | 3 | 4;
  related: FeatureRef[];
};

function r(
  kind: CatalogKind,
  slug: string,
  role: ComponentRole,
  related: FeatureRef[] = [],
  compositionTier?: 1 | 2 | 3 | 4,
): ComponentRoleEntry {
  return { kind, slug, role, related, compositionTier };
}

const c = 'components' as const;
const b = 'blocks' as const;
const h = 'hooks' as const;
const p = 'providers' as const;
const s = 'services' as const;

/** Синхронизировано с mosuk-ui **1.0.27** exports (`list_components`). */
export const componentRoleCatalog: ComponentRoleEntry[] = [
  r(b, 'hero-sheet', 'block', [{ kind: c, slug: 'drawer' }]),
  r(b, 'yandex-map', 'block', [{ kind: p, slug: 'yandex-map' }]),
  r(c, 'accordion', 'containers', [{ kind: c, slug: 'section' }]),
  r(c, 'action', 'actions', [{ kind: c, slug: 'button' }], 1),
  r(c, 'area-chart', 'data-viz', [
    { kind: c, slug: 'chart-legend' },
    { kind: c, slug: 'chart-tooltip' },
  ]),
  r(c, 'article', 'texts', [{ kind: c, slug: 'typography' }]),
  r(c, 'avatar', 'display', [{ kind: c, slug: 'avatar-group' }], 4),
  r(c, 'avatar-group', 'display', [{ kind: c, slug: 'avatar' }]),
  r(c, 'badge', 'display', [{ kind: c, slug: 'chip' }]),
  r(c, 'bar-chart', 'data-viz', [
    { kind: c, slug: 'chart-legend' },
    { kind: c, slug: 'chart-tooltip' },
  ]),
  r(c, 'breadcrumbs', 'navigation', [{ kind: c, slug: 'typography' }]),
  r(c, 'button', 'actions', [{ kind: c, slug: 'button-group' }], 1),
  r(c, 'button-actions', 'actions', [{ kind: c, slug: 'button' }]),
  r(c, 'chip', 'actions', [{ kind: c, slug: 'button' }], 1),
  r(c, 'button-group', 'actions', [{ kind: c, slug: 'button' }], 2),
  r(c, 'calendar', 'forms', [{ kind: c, slug: 'input' }]),
  r(c, 'card', 'containers', [{ kind: c, slug: 'section' }]),
  r(c, 'chart-legend', 'data-viz', [{ kind: c, slug: 'line-chart' }]),
  r(c, 'chart-tooltip', 'data-viz', [{ kind: c, slug: 'line-chart' }]),
  r(c, 'chat', 'collections', [{ kind: c, slug: 'typography' }]),
  r(c, 'checkbox', 'actions', [{ kind: c, slug: 'switch' }], 4),
  r(c, 'code', 'display', [{ kind: c, slug: 'typography' }]),
  r(c, 'composed-chart', 'data-viz', [
    { kind: c, slug: 'chart-legend' },
    { kind: c, slug: 'chart-tooltip' },
  ]),
  r(c, 'context-menu', 'overlays', [{ kind: c, slug: 'popover' }]),
  r(c, 'counter', 'texts', [{ kind: c, slug: 'hint' }]),
  r(c, 'dialog', 'overlays', [{ kind: c, slug: 'drawer' }]),
  r(c, 'drawer', 'overlays', [{ kind: c, slug: 'dialog' }]),
  r(c, 'empty', 'display', [{ kind: c, slug: 'button' }], 2),
  r(c, 'fieldset', 'forms', [
    { kind: c, slug: 'input' },
    { kind: c, slug: 'hint' },
  ]),
  r(c, 'file', 'display', [{ kind: c, slug: 'upload' }]),
  r(c, 'hint', 'texts', [{ kind: c, slug: 'typography' }]),
  r(c, 'image', 'display', [{ kind: c, slug: 'video' }]),
  r(c, 'input', 'forms', [
    { kind: c, slug: 'input-group' },
    { kind: c, slug: 'textarea' },
  ], 3),
  r(c, 'input-group', 'forms', [{ kind: c, slug: 'input' }], 3),
  r(c, 'input-otp', 'forms', [{ kind: c, slug: 'input' }]),
  r(c, 'kanban', 'collections', [{ kind: c, slug: 'sortable' }]),
  r(c, 'keyboard', 'display', []),
  r(c, 'line-chart', 'data-viz', [
    { kind: c, slug: 'chart-legend' },
    { kind: c, slug: 'chart-tooltip' },
  ]),
  r(c, 'link', 'texts', [{ kind: c, slug: 'typography' }], 3),
  r(c, 'list-box', 'forms', [{ kind: c, slug: 'select' }]),
  r(c, 'markdown', 'texts', [{ kind: c, slug: 'typography' }]),
  r(c, 'multi-select', 'forms', [{ kind: c, slug: 'select' }]),
  r(c, 'navigation-menu', 'navigation', [{ kind: c, slug: 'popover' }]),
  r(c, 'observer', 'display', []),
  r(c, 'pie-chart', 'data-viz', [
    { kind: c, slug: 'chart-legend' },
    { kind: c, slug: 'chart-tooltip' },
  ]),
  r(c, 'popover', 'overlays', [{ kind: c, slug: 'tooltip' }]),
  r(c, 'progress-bar', 'display', [{ kind: c, slug: 'progress-circle' }]),
  r(c, 'progress-circle', 'display', [{ kind: c, slug: 'progress-bar' }]),
  r(c, 'radar-chart', 'data-viz', [{ kind: c, slug: 'chart-tooltip' }]),
  r(c, 'radial-chart', 'data-viz', [{ kind: c, slug: 'chart-tooltip' }]),
  r(c, 'scroll-shadow', 'containers', [{ kind: c, slug: 'section' }]),
  r(c, 'section', 'containers', [{ kind: c, slug: 'typography' }]),
  r(c, 'segment', 'navigation', [
    { kind: c, slug: 'toggle' },
    { kind: c, slug: 'tabs' },
  ], 2),
  r(c, 'select', 'forms', [{ kind: c, slug: 'multi-select' }]),
  r(c, 'separator', 'containers', [{ kind: c, slug: 'section' }]),
  r(c, 'skeleton', 'display', []),
  r(c, 'slider', 'actions', [{ kind: c, slug: 'slider-cell' }]),
  r(c, 'slider-cell', 'actions', [{ kind: c, slug: 'slider' }]),
  r(c, 'sortable', 'collections', [{ kind: c, slug: 'kanban' }]),
  r(c, 'specifications', 'display', [{ kind: c, slug: 'typography' }]),
  r(c, 'stepper', 'navigation', [{ kind: c, slug: 'tabs' }]),
  r(c, 'swiper', 'display', []),
  r(c, 'switch', 'actions', [{ kind: c, slug: 'checkbox' }], 4),
  r(c, 'table', 'collections', [{ kind: c, slug: 'typography' }]),
  r(c, 'tabs', 'navigation', [{ kind: c, slug: 'segment' }], 2),
  r(c, 'textarea', 'forms', [{ kind: c, slug: 'input' }], 3),
  r(c, 'toast', 'overlays', [
    { kind: p, slug: 'toasts' },
    { kind: h, slug: 'toasts' },
    { kind: s, slug: 'toasts' },
  ]),
  r(c, 'toggle', 'navigation', [{ kind: c, slug: 'segment' }], 2),
  r(c, 'tooltip', 'overlays', [{ kind: c, slug: 'popover' }]),
  r(c, 'typography', 'texts', [{ kind: c, slug: 'hint' }], 3),
  r(c, 'upload', 'forms', [{ kind: c, slug: 'file' }]),
  r(c, 'video', 'display', [{ kind: c, slug: 'image' }]),
  r(h, 'screen-size', 'hook', []),
  r(h, 'storage-cookie', 'hook', [{ kind: s, slug: 'storage-cookie' }]),
  r(h, 'storage-local', 'hook', [{ kind: s, slug: 'storage-local' }]),
  r(h, 'theme', 'hook', [{ kind: p, slug: 'theme' }]),
  r(h, 'toasts', 'hook', [
    { kind: p, slug: 'toasts' },
    { kind: s, slug: 'toasts' },
    { kind: c, slug: 'toast' },
  ]),
  r(p, 'tbank', 'provider', []),
  r(p, 'theme', 'provider', [{ kind: h, slug: 'theme' }]),
  r(p, 'toasts', 'provider', [
    { kind: h, slug: 'toasts' },
    { kind: s, slug: 'toasts' },
    { kind: c, slug: 'toast' },
  ]),
  r(p, 'yandex-map', 'provider', [{ kind: b, slug: 'yandex-map' }]),
  r(p, 'yandex-metrika', 'provider', []),
  r(s, 'storage-cookie', 'service', [{ kind: h, slug: 'storage-cookie' }]),
  r(s, 'storage-local', 'service', [{ kind: h, slug: 'storage-local' }]),
  r(s, 'toasts', 'service', [
    { kind: p, slug: 'toasts' },
    { kind: h, slug: 'toasts' },
  ]),
];

const roleByKey = new Map(
  componentRoleCatalog.map((entry) => [
    `${entry.kind}/${entry.slug}`,
    entry,
  ]),
);

export function findComponentRole(
  kind: CatalogKind,
  slug: string,
): ComponentRoleEntry | undefined {
  return roleByKey.get(`${kind}/${slug.toLowerCase()}`);
}

export function catalogFallbackFromRoles(): FeatureRef[] {
  return componentRoleCatalog.map(({ kind, slug }) => ({ kind, slug }));
}