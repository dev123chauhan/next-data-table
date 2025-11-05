'use client';

import React from 'react';
import { TableHead, TableRow, TableCell, TableSortLabel } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setSorting } from '@/store/slices/tableSlice';
import { Column } from '@/store/types';

interface TableHeaderProps {
  columns: Column[];
}

const TableHeader: React.FC<TableHeaderProps> = ({ columns }) => {
  const dispatch = useDispatch();
  const { sortColumn, sortDirection } = useSelector((state: RootState) => state.table);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const handleSort = (columnId: string) => {
    const newDirection = sortColumn === columnId && sortDirection === 'asc' ? 'desc' : 'asc';
    dispatch(setSorting({ column: columnId, direction: newDirection }));
  };

  return (
    <TableHead>
      <TableRow sx={{ bgcolor: darkMode ? '#0f172a' : '#f8fafc' }}>
        {columns
          .filter((col) => col.visible)
          .map((column) => (
            <TableCell
              key={column.id}
              sx={{
                fontWeight: 600,
                color: darkMode ? '#e2e8f0' : '#1e293b',
                minWidth: 150,
              }}
            >
              {column.sortable ? (
                <TableSortLabel
                  active={sortColumn === column.id}
                  direction={sortColumn === column.id ? sortDirection : 'asc'}
                  onClick={() => handleSort(column.id)}
                  sx={{
                    '&.MuiTableSortLabel-root': {
                      color: darkMode ? '#e2e8f0' : '#1e293b',
                    },
                    '&.Mui-active': {
                      color: '#6366f1',
                    },
                    '& .MuiTableSortLabel-icon': {
                      color: '#6366f1 !important',
                    },
                  }}
                >
                  {column.label}
                </TableSortLabel>
              ) : (
                column.label
              )}
            </TableCell>
          ))}
        <TableCell
          sx={{
            fontWeight: 600,
            color: darkMode ? '#e2e8f0' : '#1e293b',
            minWidth: 120,
          }}
        >
          Actions
        </TableCell>
      </TableRow>
    </TableHead>
  );
};

export default TableHeader;