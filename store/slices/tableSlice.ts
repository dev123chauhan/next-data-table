import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableState, RowData, Column } from '../types';

const initialColumns: Column[] = [
  { id: 'name', label: 'Name', visible: true, sortable: true, editable: true, type: 'text' },
  { id: 'email', label: 'Email', visible: true, sortable: true, editable: true, type: 'email' },
  { id: 'age', label: 'Age', visible: true, sortable: true, editable: true, type: 'number' },
  { id: 'role', label: 'Role', visible: true, sortable: true, editable: true, type: 'text' },
  { id: 'department', label: 'Department', visible: true, sortable: true, editable: true, type: 'text' },
  { id: 'location', label: 'Location', visible: true, sortable: true, editable: true, type: 'text' },
];

const initialData: RowData[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer', department: 'Engineering', location: 'New York' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: 32, role: 'Designer', department: 'Design', location: 'San Francisco' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', age: 45, role: 'Manager', department: 'Operations', location: 'Chicago' },
  { id: '4', name: 'Alice Williams', email: 'alice@example.com', age: 26, role: 'Developer', department: 'Engineering', location: 'Austin' },
  { id: '5', name: 'Charlie Brown', email: 'charlie@example.com', age: 35, role: 'Product Manager', department: 'Product', location: 'Seattle' },
  { id: '6', name: 'Diana Prince', email: 'diana@example.com', age: 29, role: 'Designer', department: 'Design', location: 'Los Angeles' },
  { id: '7', name: 'Ethan Hunt', email: 'ethan@example.com', age: 38, role: 'Security', department: 'IT', location: 'Boston' },
  { id: '8', name: 'Fiona Green', email: 'fiona@example.com', age: 31, role: 'Analyst', department: 'Finance', location: 'Miami' },
  { id: '9', name: 'George Miller', email: 'george@example.com', age: 42, role: 'Director', department: 'Operations', location: 'Denver' },
  { id: '10', name: 'Hannah Lee', email: 'hannah@example.com', age: 27, role: 'Developer', department: 'Engineering', location: 'Portland' },
];

const initialState: TableState = {
  data: initialData,
  columns: initialColumns,
  searchQuery: '',
  page: 0,
  rowsPerPage: 10,
  sortColumn: '',
  sortDirection: 'asc',
  editingRows: [],
  editedData: {},
  loading: false,
  error: null,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<RowData[]>) => {
      state.data = action.payload;
    },
    addRows: (state, action: PayloadAction<RowData[]>) => {
      state.data = [...state.data, ...action.payload];
    },
    updateRow: (state, action: PayloadAction<RowData>) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.data = state.data.filter(row => row.id !== action.payload);
      state.editingRows = state.editingRows.filter(id => id !== action.payload);
      delete state.editedData[action.payload];
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 0;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },
    setSorting: (state, action: PayloadAction<{ column: string; direction: 'asc' | 'desc' }>) => {
      state.sortColumn = action.payload.column;
      state.sortDirection = action.payload.direction;
    },
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
    addColumn: (state, action: PayloadAction<Column>) => {
      state.columns.push(action.payload);
      state.data = state.data.map(row => ({
        ...row,
        [action.payload.id]: ''
      }));
    },
    startEditing: (state, action: PayloadAction<string>) => {
      if (!state.editingRows.includes(action.payload)) {
        state.editingRows.push(action.payload);
        const row = state.data.find(r => r.id === action.payload);
        if (row) {
          state.editedData[action.payload] = { ...row };
        }
      }
    },
    cancelEditing: (state, action: PayloadAction<string>) => {
      state.editingRows = state.editingRows.filter(id => id !== action.payload);
      delete state.editedData[action.payload];
    },
    updateEditedCell: (state, action: PayloadAction<{ rowId: string; columnId: string; value: string | number }>) => {
      const { rowId, columnId, value } = action.payload;
      if (state.editedData[rowId]) {
        state.editedData[rowId][columnId] = value;
      }
    },
    saveEdit: (state, action: PayloadAction<string>) => {
      const edited = state.editedData[action.payload];
      if (edited) {
        const index = state.data.findIndex(row => row.id === action.payload);
        if (index !== -1) {
          state.data[index] = edited;
        }
        state.editingRows = state.editingRows.filter(id => id !== action.payload);
        delete state.editedData[action.payload];
      }
    },
    saveAllEdits: (state) => {
      state.editingRows.forEach(rowId => {
        const edited = state.editedData[rowId];
        if (edited) {
          const index = state.data.findIndex(row => row.id === rowId);
          if (index !== -1) {
            state.data[index] = edited;
          }
        }
      });
      state.editingRows = [];
      state.editedData = {};
    },
    cancelAllEdits: (state) => {
      state.editingRows = [];
      state.editedData = {};
    },
  },
});

export const {
  setData,
  addRows,
  updateRow,
  deleteRow,
  setSearchQuery,
  setPage,
  setRowsPerPage,
  setSorting,
  toggleColumnVisibility,
  addColumn,
  startEditing,
  cancelEditing,
  updateEditedCell,
  saveEdit,
  saveAllEdits,
  cancelAllEdits,
} = tableSlice.actions;

export default tableSlice.reducer;