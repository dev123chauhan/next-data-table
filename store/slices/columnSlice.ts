// This file is optional - column logic is now in tableSlice
// Keeping for reference if you want separate column management

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Column } from '../types';

interface ColumnState {
  columns: Column[];
}

const initialState: ColumnState = {
  columns: [],
};

const columnSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
    setColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload;
    },
    toggleVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
  },
});

export const { setColumns, toggleVisibility } = columnSlice.actions;
export default columnSlice.reducer;