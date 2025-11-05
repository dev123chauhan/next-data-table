'use client';

import React from 'react';
import { TextField } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { Column } from '@/store/types';

interface EditableCellProps {
  value: string | number | undefined;
  column: Column;
  onChange: (value: string | number) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({ value, column, onChange }) => {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = column.type === 'number' ? Number(e.target.value) : e.target.value;
    onChange(newValue);
  };

  return (
    <TextField
      value={value || ''}
      onChange={handleChange}
      size="small"
      fullWidth
      type={column.type === 'number' ? 'number' : column.type === 'email' ? 'email' : 'text'}
      sx={{
        '& .MuiOutlinedInput-root': {
          bgcolor: darkMode ? '#0f172a' : '#fff',
          color: darkMode ? '#fff' : '#000',
        },
      }}
    />
  );
};

export default EditableCell;