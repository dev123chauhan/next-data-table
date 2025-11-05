'use client';

import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { DarkMode, LightMode } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { toggleTheme } from '@/store/slices/themeSlice';

const ThemeToggle: React.FC = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <Tooltip title={darkMode ? 'Light mode' : 'Dark mode'}>
      <IconButton
        onClick={() => dispatch(toggleTheme())}
        sx={{
          bgcolor: darkMode ? '#1e293b' : '#fff',
          '&:hover': {
            bgcolor: darkMode ? '#334155' : '#f1f5f9',
          },
        }}
      >
        {darkMode ? (
          <LightMode sx={{ color: '#fbbf24' }} />
        ) : (
          <DarkMode sx={{ color: '#6366f1' }} />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;