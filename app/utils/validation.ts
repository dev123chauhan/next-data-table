import { RowData } from '@/store/types';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateAge = (age: number | string): boolean => {
  const numAge = Number(age);
  return !isNaN(numAge) && numAge > 0 && numAge <= 150;
};

export const validateRequired = (value: string | number | undefined): boolean => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '';
  return true;
};

export const validateRow = (row: RowData): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  if (!validateRequired(row.name)) {
    errors.name = 'Name is required';
  }

  if (!validateRequired(row.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(String(row.email))) {
    errors.email = 'Invalid email format';
  }

  if (row.age !== undefined && !validateAge(row.age)) {
    errors.age = 'Age must be between 1 and 150';
  }

  if (!validateRequired(row.role)) {
    errors.role = 'Role is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateCSVFile = (file: File): { valid: boolean; error?: string } => {
  if (!file) {
    return { valid: false, error: 'No file selected' };
  }

  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 10MB limit' };
  }

  const validTypes = ['text/csv', 'application/vnd.ms-excel', 'text/plain'];
  const validExtensions = ['.csv'];
  
  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
  
  if (!validTypes.includes(file.type) && !validExtensions.includes(fileExtension)) {
    return { valid: false, error: 'Invalid file type. Please upload a CSV file' };
  }

  return { valid: true };
};