'use client';

import React, { useState, useMemo } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableContainer,
  TablePagination,
  Box,
  Typography,
  Button,
  Chip,
  Snackbar,
  Alert,
} from '@mui/material';
import { Settings, Save, Cancel } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import {
  setPage,
  setRowsPerPage,
  deleteRow,
  saveAllEdits,
  cancelAllEdits,
} from '@/store/slices/tableSlice';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import SearchBar from '../Controls/SearchBar';
import ImportExport from '../Controls/ImportExport';
import ThemeToggle from '../Controls/ThemeToggle';
import ConfirmDialog from '../Modals/ConfirmDialog';
import { ROWS_PER_PAGE_OPTIONS, SUCCESS_MESSAGES } from '@/app/utils/constants';
import ManageColumnsModal from '../Modals/ManageColumnsModal';

const DataTable: React.FC = () => {
  const dispatch = useDispatch();
  const {
    data,
    columns,
    searchQuery,
    page,
    rowsPerPage,
    sortColumn,
    sortDirection,
    editingRows,
  } = useSelector((state: RootState) => state.table);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const [columnsModalOpen, setColumnsModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; id: string | null }>({
    open: false,
    id: null,
  });
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  const filteredData = useMemo(() => {
    if (!searchQuery) return data;

    return data.filter((row) => {
      const searchLower = searchQuery.toLowerCase();
      return Object.values(row).some((val) =>
        String(val).toLowerCase().includes(searchLower)
      );
    });
  }, [data, searchQuery]);

  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal).toLowerCase();
      const bStr = String(bVal).toLowerCase();

      if (sortDirection === 'asc') {
        return aStr.localeCompare(bStr);
      }
      return bStr.localeCompare(aStr);
    });
  }, [filteredData, sortColumn, sortDirection]);

  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, page, rowsPerPage]);

  const handleChangePage = (event: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  const handleDelete = (id: string) => {
    setDeleteDialog({ open: true, id });
  };

  const confirmDelete = () => {
    if (deleteDialog.id) {
      dispatch(deleteRow(deleteDialog.id));
      setSnackbar({
        open: true,
        message: SUCCESS_MESSAGES.ROW_DELETED,
        severity: 'success',
      });
    }
    setDeleteDialog({ open: false, id: null });
  };

  const handleSaveAll = () => {
    dispatch(saveAllEdits());
    setSnackbar({
      open: true,
      message: 'All changes saved successfully',
      severity: 'success',
    });
  };

  const handleCancelAll = () => {
    dispatch(cancelAllEdits());
    setSnackbar({
      open: true,
      message: 'All changes cancelled',
      severity: 'success',
    });
  };

  const visibleColumns = columns.filter((col) => col.visible);

  return (
    <Box>
      <Box
        sx={{
          mb: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ color: darkMode ? '#fff' : '#1a237e', fontWeight: 700, mb: 1 }}
          >
            📊 Data Table Manager
          </Typography>
          <Typography variant="body2" sx={{ color: darkMode ? '#9ca3af' : '#64748b' }}>
            Manage your data with advanced features
          </Typography>
        </Box>
        <ThemeToggle />
      </Box>

      <Paper
        sx={{
          p: 3,
          mb: 3,
          bgcolor: darkMode ? '#1e293b' : '#fff',
          borderRadius: 2,
          boxShadow: darkMode
            ? '0 4px 6px rgba(0,0,0,0.3)'
            : '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
          <SearchBar />

          <Button
            variant="contained"
            startIcon={<Settings />}
            onClick={() => setColumnsModalOpen(true)}
            sx={{
              bgcolor: '#6366f1',
              '&:hover': { bgcolor: '#4f46e5' },
            }}
          >
            Manage Columns
          </Button>

          <ImportExport />
        </Box>

        {editingRows.length > 0 && (
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<Save />}
              onClick={handleSaveAll}
              sx={{
                bgcolor: '#10b981',
                '&:hover': { bgcolor: '#059669' },
              }}
            >
              Save All ({editingRows.length})
            </Button>
            <Button
              variant="outlined"
              startIcon={<Cancel />}
              onClick={handleCancelAll}
              sx={{
                borderColor: darkMode ? '#475569' : '#cbd5e1',
                color: darkMode ? '#e2e8f0' : '#475569',
              }}
            >
              Cancel All
            </Button>
          </Box>
        )}

        <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label={`${sortedData.length} rows`}
            size="small"
            sx={{
              bgcolor: darkMode ? '#0f172a' : '#ede9fe',
              color: darkMode ? '#c4b5fd' : '#7c3aed',
            }}
          />
          <Chip
            label={`${visibleColumns.length} visible columns`}
            size="small"
            sx={{
              bgcolor: darkMode ? '#0f172a' : '#dbeafe',
              color: darkMode ? '#93c5fd' : '#2563eb',
            }}
          />
          {editingRows.length > 0 && (
            <Chip
              label={`${editingRows.length} editing`}
              size="small"
              sx={{
                bgcolor: darkMode ? '#0f172a' : '#fef3c7',
                color: darkMode ? '#fcd34d' : '#d97706',
              }}
            />
          )}
        </Box>
      </Paper>

      <TableContainer
        component={Paper}
        sx={{
          bgcolor: darkMode ? '#1e293b' : '#fff',
          borderRadius: 2,
          boxShadow: darkMode
            ? '0 4px 6px rgba(0,0,0,0.3)'
            : '0 1px 3px rgba(0,0,0,0.1)',
          overflow: 'auto',
        }}
      >
        <Table>
          <TableHeader columns={columns} />
          <TableBody>
            {paginatedData.map((row) => (
              <TableRow
                key={row.id}
                row={row}
                columns={columns}
                onDelete={handleDelete}
              />
            ))}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={sortedData.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
          sx={{
            borderTop: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            color: darkMode ? '#cbd5e1' : '#64748b',
          }}
        />
      </TableContainer>

      <ManageColumnsModal
        open={columnsModalOpen}
        onClose={() => setColumnsModalOpen(false)}
      />

      <ConfirmDialog
        open={deleteDialog.open}
        title="Confirm Delete"
        message="Are you sure you want to delete this row? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteDialog({ open: false, id: null })}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            bgcolor: darkMode ? '#1e293b' : '#fff',
            color: darkMode ? '#fff' : '#000',
            boxShadow: 3,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DataTable;