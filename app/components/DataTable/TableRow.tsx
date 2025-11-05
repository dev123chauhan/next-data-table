'use client';

import React from 'react';
import { TableRow as MuiTableRow, TableCell, IconButton, Tooltip, Box } from '@mui/material';
import { Edit, Delete, Check, Close } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import {
  startEditing,
  cancelEditing,
  saveEdit,
  updateEditedCell,
} from '@/store/slices/tableSlice';
import { RowData, Column } from '@/store/types';
import EditableCell from './EditableCell';
import { validateAge } from '@/app/utils/validation';

interface TableRowProps {
  row: RowData;
  columns: Column[];
  onDelete: (id: string) => void;
}

const TableRow: React.FC<TableRowProps> = ({ row, columns, onDelete }) => {
  const dispatch = useDispatch();
  const { editingRows, editedData } = useSelector((state: RootState) => state.table);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const isEditing = editingRows.includes(row.id);
  const currentData = isEditing ? editedData[row.id] : row;

  const handleEdit = () => {
    dispatch(startEditing(row.id));
  };

  const handleCancel = () => {
    dispatch(cancelEditing(row.id));
  };

  const handleSave = () => {
    if (currentData.age && !validateAge(currentData.age)) {
      alert('Age must be a valid number between 1 and 150');
      return;
    }
    dispatch(saveEdit(row.id));
  };

  const handleCellChange = (columnId: string, value: string | number) => {
    dispatch(updateEditedCell({ rowId: row.id, columnId, value }));
  };

  const visibleColumns = columns.filter((col) => col.visible);

  return (
    <MuiTableRow
      sx={{
        '&:hover': { bgcolor: darkMode ? '#334155' : '#f8fafc' },
        bgcolor: isEditing ? (darkMode ? '#1e3a5f' : '#eff6ff') : 'transparent',
      }}
    >
      {visibleColumns.map((column) => (
        <TableCell key={column.id} sx={{ color: darkMode ? '#cbd5e1' : '#334155' }}>
          {isEditing && column.editable ? (
            <EditableCell
              value={currentData[column.id]}
              column={column}
              onChange={(value) => handleCellChange(column.id, value)}
            />
          ) : (
            currentData[column.id]
          )}
        </TableCell>
      ))}
      <TableCell>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {isEditing ? (
            <>
              <Tooltip title="Save">
                <IconButton size="small" onClick={handleSave} sx={{ color: '#10b981' }}>
                  <Check fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Cancel">
                <IconButton size="small" onClick={handleCancel} sx={{ color: '#ef4444' }}>
                  <Close fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <>
              <Tooltip title="Edit">
                <IconButton
                  size="small"
                  onClick={handleEdit}
                  sx={{ color: darkMode ? '#60a5fa' : '#3b82f6' }}
                >
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton
                  size="small"
                  onClick={() => onDelete(row.id)}
                  sx={{ color: darkMode ? '#f87171' : '#ef4444' }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Box>
      </TableCell>
    </MuiTableRow>
  );
};

export default TableRow;