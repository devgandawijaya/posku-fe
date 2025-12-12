import api from './api';
import type { LoginResponse } from '../models/auth.model';

export const authService = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await api.post('/employees/login', { username, password });
    return response.data;
  },
};