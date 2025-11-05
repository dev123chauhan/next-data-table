export interface RowData {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
  [key: string]: string | number | undefined;
}

export interface Column {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
  editable: boolean;
  type?: 'text' | 'number' | 'email';
}

export interface TableState {
  data: RowData[];
  columns: Column[];
  searchQuery: string;
  page: number;
  rowsPerPage: number;
  sortColumn: string;
  sortDirection: 'asc' | 'desc';
  editingRows: string[];
  editedData: Record<string, RowData>;
  loading: boolean;
  error: string | null;
}

export interface ThemeState {
  darkMode: boolean;
}

export interface RootState {
  table: TableState;
  theme: ThemeState;
}