import { useState } from 'react';
import { authService } from '../services/auth.service';
import { storageService } from '../services/storage.service';
import type { LoginPayload, LoginResponse } from '../models/auth.model';

export const useLoginController = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (payload: LoginPayload): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const result: LoginResponse = await authService.login(payload.username, payload.password);

      // Simpan ke localStorage via service
      storageService.setToken(result.token);
      storageService.setEmployee(result.employee);

    } catch (err: unknown) {
      setError('Login gagal');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    storageService.clearAuth();
  };

  return { login, logout, loading, error };
};