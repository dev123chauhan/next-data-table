'use client';

import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { Search } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setSearchQuery } from '@/store/slices/tableSlice';

const SearchBar: React.FC = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state: RootState) => state.table.searchQuery);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <TextField
      placeholder="Search all fields..."
      value={searchQuery}
      onChange={(e) => dispatch(setSearchQuery(e.target.value))}
      size="small"
      sx={{
        flex: 1,
        minWidth: 250,
        '& .MuiOutlinedInput-root': {
          bgcolor: darkMode ? '#0f172a' : '#f8fafc',
          color: darkMode ? '#fff' : '#000',
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search sx={{ color: darkMode ? '#64748b' : '#94a3b8' }} />
          </InputAdornment>
        ),
      }}
    />
  );
};

export default SearchBar;