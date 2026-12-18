export const PageTableRowsConstants = [
  {
    id: '1',
    name: 'Kate Moore',
    role: 'CEO',
    status: 'Active',
  },
  {
    id: '2',
    name: 'John Smith',
    role: 'CTO',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Sara Johnson',
    role: 'CMO',
    status: 'On Leave',
  },
  {
    id: '4',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
  },
] as const;

export const PageTableColumnsConstants = [
  {
    id: 'name',
    name: 'Name',
    isRowHeader: true,
  },
  {
    id: 'role',
    name: 'Role',
    isRowHeader: false,
  },
  {
    id: 'status',
    name: 'Status',
    isRowHeader: false,
  },
] as const;

export type PageTableRow = {
  id: string;
  name: string;
  role: string;
  status: string;
};
