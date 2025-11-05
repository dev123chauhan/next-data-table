'use client';

import React, { useState } from 'react';
import { Button, Box, Snackbar, Alert, LinearProgress, Typography } from '@mui/material';
import { FileUpload, FileDownload, GetApp } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { addRows, addColumn } from '@/store/slices/tableSlice';
import { parseCSVFile, exportToCSV, generateSampleCSV } from '@/app/utils/csvUtils';
import { validateCSVFile } from '@/app/utils/validation';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '@/app/utils/constants';

const ImportExport: React.FC = () => {
  const dispatch = useDispatch();
  const { data, columns } = useSelector((state: RootState) => state.table);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'warning' | 'info';
  }>({ open: false, message: '', severity: 'success' });

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file
    const validation = validateCSVFile(file);
    if (!validation.valid) {
      setSnackbar({ 
        open: true, 
        message: validation.error || ERROR_MESSAGES.INVALID_CSV, 
        severity: 'error' 
      });
      event.target.value = '';
      return;
    }

    setLoading(true);

    try {
      const result = await parseCSVFile(file, columns);

      // Add new columns
      result.newColumns.forEach(col => {
        dispatch(addColumn(col));
      });

      // Add rows
      dispatch(addRows(result.rows));

      // Show success with warnings if any
      let message = `${SUCCESS_MESSAGES.ROWS_IMPORTED} (${result.rows.length} rows)`;
      let severity: 'success' | 'warning' = 'success';

      if (result.errors.length > 0) {
        message += `. ${result.errors.length} warnings found.`;
        severity = 'warning';
        console.warn('Import warnings:', result.errors);
      }

      setSnackbar({
        open: true,
        message,
        severity,
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : ERROR_MESSAGES.INVALID_CSV,
        severity: 'error',
      });
    } finally {
      setLoading(false);
      event.target.value = '';
    }
  };

  const handleExport = () => {
    try {
      if (data.length === 0) {
        setSnackbar({
          open: true,
          message: 'No data to export',
          severity: 'warning',
        });
        return;
      }

      exportToCSV(data, columns);
      
      setSnackbar({
        open: true,
        message: SUCCESS_MESSAGES.DATA_EXPORTED,
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to export data',
        severity: 'error',
      });
    }
  };

  const handleDownloadSample = () => {
    try {
      generateSampleCSV();
      setSnackbar({
        open: true,
        message: 'Sample CSV downloaded successfully',
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to download sample',
        severity: 'error',
      });
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      <Button
        variant="outlined"
        component="label"
        startIcon={<FileUpload />}
        disabled={loading}
        sx={{
          borderColor: darkMode ? '#475569' : '#cbd5e1',
          color: darkMode ? '#e2e8f0' : '#475569',
          '&:hover': {
            borderColor: darkMode ? '#64748b' : '#94a3b8',
            bgcolor: darkMode ? '#334155' : '#f8fafc',
          },
        }}
      >
        Import CSV
        <input 
          type="file" 
          hidden 
          accept=".csv,text/csv,application/vnd.ms-excel" 
          onChange={handleImport} 
        />
      </Button>

      <Button
        variant="outlined"
        startIcon={<FileDownload />}
        onClick={handleExport}
        disabled={loading}
        sx={{
          borderColor: darkMode ? '#475569' : '#cbd5e1',
          color: darkMode ? '#e2e8f0' : '#475569',
          '&:hover': {
            borderColor: darkMode ? '#64748b' : '#94a3b8',
            bgcolor: darkMode ? '#334155' : '#f8fafc',
          },
        }}
      >
        Export CSV
      </Button>

      <Button
        variant="text"
        startIcon={<GetApp />}
        onClick={handleDownloadSample}
        size="small"
        sx={{
          color: darkMode ? '#94a3b8' : '#64748b',
          '&:hover': {
            bgcolor: darkMode ? '#334155' : '#f8fafc',
          },
        }}
      >
        Sample CSV
      </Button>

      {loading && (
        <Box sx={{ width: '100%', mt: 1 }}>
          <LinearProgress />
          <Typography variant="caption" sx={{ color: darkMode ? '#94a3b8' : '#64748b', mt: 0.5 }}>
            Processing CSV file...
          </Typography>
        </Box>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            bgcolor: darkMode ? '#1e293b' : '#fff',
            color: darkMode ? '#fff' : '#000',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ImportExport;