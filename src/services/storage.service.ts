import type { Employee } from '../models/auth.model';

const STORAGE_KEY = {
  TOKEN: 'authToken',
  EMPLOYEE: 'employeeData',
};

export const storageService = {
  setToken: (token: string) => localStorage.setItem(STORAGE_KEY.TOKEN, token),
  getToken: () => localStorage.getItem(STORAGE_KEY.TOKEN),

  setEmployee: (employee: Employee) =>
    localStorage.setItem(STORAGE_KEY.EMPLOYEE, JSON.stringify(employee)),

  getEmployee: (): Employee | null => {
    const data = localStorage.getItem(STORAGE_KEY.EMPLOYEE);
    if (!data) return null;
    try {
      return JSON.parse(data) as Employee;
    } catch {
      return null;
    }
  },

  clearAuth: () => {
    localStorage.removeItem(STORAGE_KEY.TOKEN);
    localStorage.removeItem(STORAGE_KEY.EMPLOYEE);
  },
};
