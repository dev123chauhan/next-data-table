'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  Typography,
  IconButton,
} from '@mui/material';
import { Add, Close } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { toggleColumnVisibility, addColumn } from '@/store/slices/tableSlice';
import { ERROR_MESSAGES } from '@/app/utils/constants';

interface ManageColumnsModalProps {
  open: boolean;
  onClose: () => void;
}

const ManageColumnsModal: React.FC<ManageColumnsModalProps> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.table.columns);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  
  const [newColumnName, setNewColumnName] = useState('');
  const [error, setError] = useState('');

  const handleAddColumn = () => {
    if (!newColumnName.trim()) {
      setError('Column name is required');
      return;
    }

    const columnId = newColumnName.toLowerCase().replace(/\s+/g, '_');
    const exists = columns.some(col => col.id === columnId);

    if (exists) {
      setError(ERROR_MESSAGES.COLUMN_EXISTS);
      return;
    }

    dispatch(
      addColumn({
        id: columnId,
        label: newColumnName,
        visible: true,
        sortable: true,
        editable: true,
        type: 'text',
      })
    );

    setNewColumnName('');
    setError('');
  };

  const handleClose = () => {
    setNewColumnName('');
    setError('');
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: darkMode ? '#1e293b' : '#fff',
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle
        sx={{
          color: darkMode ? '#fff' : '#1e293b',
          fontWeight: 600,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        Manage Columns
        <IconButton onClick={handleClose} size="small">
          <Close sx={{ color: darkMode ? '#94a3b8' : '#64748b' }} />
        </IconButton>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mb: 3, mt: 1 }}>
          <Typography
            variant="subtitle2"
            sx={{ mb: 2, color: darkMode ? '#cbd5e1' : '#64748b', fontWeight: 600 }}
          >
            Toggle Column Visibility
          </Typography>
          {columns.map((column) => (
            <FormControlLabel
              key={column.id}
              control={
                <Checkbox
                  checked={column.visible}
                  onChange={() => dispatch(toggleColumnVisibility(column.id))}
                  sx={{
                    color: darkMode ? '#64748b' : '#94a3b8',
                    '&.Mui-checked': { color: '#6366f1' },
                  }}
                />
              }
              label={column.label}
              sx={{
                display: 'flex',
                mb: 1,
                color: darkMode ? '#e2e8f0' : '#334155',
              }}
            />
          ))}
        </Box>

        <Box
          sx={{
            mt: 3,
            pt: 3,
            borderTop: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{ mb: 2, color: darkMode ? '#cbd5e1' : '#64748b', fontWeight: 600 }}
          >
            Add New Column
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              placeholder="Column name"
              value={newColumnName}
              onChange={(e) => {
                setNewColumnName(e.target.value);
                setError('');
              }}
              size="small"
              fullWidth
              error={!!error}
              helperText={error}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: darkMode ? '#0f172a' : '#f8fafc',
                  color: darkMode ? '#fff' : '#000',
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleAddColumn}
              sx={{
                minWidth: 'auto',
                px: 2,
                bgcolor: '#6366f1',
                '&:hover': { bgcolor: '#4f46e5' },
              }}
            >
              <Add />
            </Button>
          </Box>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={handleClose}
          variant="contained"
          sx={{
            bgcolor: '#6366f1',
            '&:hover': { bgcolor: '#4f46e5' },
          }}
        >
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ManageColumnsModal;