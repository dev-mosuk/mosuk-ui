export const PageHandbookNavConstants = [
  {
    href: '/overview/handbook/shared',
    label: 'Shared',
  },
  {
    href: '/overview/handbook/components',
    label: 'Components',
  },
  {
    href: '/overview/handbook/pages',
    label: 'Pages',
  },
  {
    href: '/overview/handbook/naming',
    label: 'Naming',
  },
  {
    href: '/overview/handbook/styling',
    label: 'Styling',
  },
] as const;

export function getHandbookNeighbors(href: string) {
  const index = PageHandbookNavConstants.findIndex(
    (item) => item.href === href,
  );
  return {
    prev:
      index > 0 ? PageHandbookNavConstants[index - 1] : undefined,
    next:
      index >= 0 && index < PageHandbookNavConstants.length - 1
        ? PageHandbookNavConstants[index + 1]
        : undefined,
  };
}
