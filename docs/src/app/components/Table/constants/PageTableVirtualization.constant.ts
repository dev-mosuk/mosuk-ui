export type PageTableVirtualizationRow = {
  id: number;
  name: string;
  role: string;
  email: string;
};

const ROLES = [
  'Engineer',
  'Designer',
  'Product Manager',
  'Analyst',
  'Support',
] as const;

function buildVirtualizationRows(
  count: number,
): PageTableVirtualizationRow[] {
  const rows: PageTableVirtualizationRow[] = [];

  for (let index = 0; index < count; index += 1) {
    const role = ROLES[index % ROLES.length] ?? ROLES[0];

    rows.push({
      email: `user${index}@example.com`,
      id: index + 1,
      name: `User ${index + 1}`,
      role,
    });
  }

  return rows;
}

export const PageTableVirtualizationConstants =
  buildVirtualizationRows(1000);