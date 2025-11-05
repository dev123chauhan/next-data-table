'use client';

import React, { ReactNode } from 'react';
import { Box, Container } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: darkMode ? '#0a0e27' : '#f5f7fa',
        py: 4,
        transition: 'background-color 0.3s ease',
      }}
    >
      <Container maxWidth="xl">
        {children}
      </Container>
    </Box>
  );
};

export default AppLayout;