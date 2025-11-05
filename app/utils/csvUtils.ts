import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { RowData, Column } from '@/store/types';

interface ParseResult {
  rows: RowData[];
  newColumns: Column[];
  errors: string[];
}

export const parseCSVFile = (file: File, existingColumns: Column[]): Promise<ParseResult> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        try {
          const rows: RowData[] = [];
          const newColumns: Column[] = [];
          const errors: string[] = [];

          if (!results.data || results.data.length === 0) {
            reject(new Error('CSV file is empty'));
            return;
          }

          // Get headers from first row
          const headers = Object.keys(results.data[0] as object);

          // Check for new columns
          headers.forEach((header) => {
            const columnId = header.toLowerCase().replace(/\s+/g, '_');
            const exists = existingColumns.some(col => col.id === columnId);
            const newExists = newColumns.some(col => col.id === columnId);

            if (!exists && !newExists) {
              newColumns.push({
                id: columnId,
                label: header,
                visible: true,
                sortable: true,
                editable: true,
                type: columnId === 'age' ? 'number' : columnId === 'email' ? 'email' : 'text'
              });
            }
          });

          // Process rows
          results.data.forEach((item: any, index: number) => {
            const row: RowData = {
              id: `imported_${Date.now()}_${index}`,
              name: '',
              email: '',
              age: 0,
              role: ''
            };

            headers.forEach((header) => {
              const columnId = header.toLowerCase().replace(/\s+/g, '_');
              let value = item[header];

              // Type conversion
              if (columnId === 'age') {
                value = typeof value === 'number' ? value : parseInt(value) || 0;
              } else {
                value = value !== null && value !== undefined ? String(value) : '';
              }

              row[columnId] = value;
            });

            // Validate required fields
            if (!row.name || !row.email) {
              errors.push(`Row ${index + 1}: Missing required fields (name or email)`);
            }

            rows.push(row);
          });

          // Handle parsing errors
          if (results.errors && results.errors.length > 0) {
            results.errors.forEach(error => {
              errors.push(`Parse error: ${error.message}`);
            });
          }

          resolve({ rows, newColumns, errors });
        } catch (error) {
          reject(error);
        }
      },
      error: (error) => {
        reject(new Error(`CSV parsing failed: ${error.message}`));
      }
    });
  });
};

export const exportToCSV = (data: RowData[], columns: Column[], filename?: string): void => {
  const visibleColumns = columns.filter(col => col.visible);
  
  // Prepare data for export
  const exportData = data.map(row => {
    const exportRow: Record<string, any> = {};
    visibleColumns.forEach(col => {
      exportRow[col.label] = row[col.id] !== undefined ? row[col.id] : '';
    });
    return exportRow;
  });

  // Convert to CSV using PapaParse
  const csv = Papa.unparse(exportData, {
    quotes: true,
    delimiter: ',',
    header: true,
    skipEmptyLines: true
  });

  // Create blob and download using FileSaver
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const fileName = filename || `data-export-${new Date().toISOString().split('T')[0]}.csv`;
  saveAs(blob, fileName);
};

export const generateSampleCSV = (): void => {
  const sampleData = [
    {
      Name: 'John Doe',
      Email: 'john@example.com',
      Age: 28,
      Role: 'Developer',
      Department: 'Engineering',
      Location: 'New York'
    },
    {
      Name: 'Jane Smith',
      Email: 'jane@example.com',
      Age: 32,
      Role: 'Designer',
      Department: 'Design',
      Location: 'San Francisco'
    },
    {
      Name: 'Bob Johnson',
      Email: 'bob@example.com',
      Age: 45,
      Role: 'Manager',
      Department: 'Operations',
      Location: 'Chicago'
    }
  ];

  const csv = Papa.unparse(sampleData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, 'sample-data.csv');
};