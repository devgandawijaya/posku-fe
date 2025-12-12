


import { LoginView } from '../components/LoginView';
import { useLoginController } from '../controllers/auth.controller';
import { useNavigate } from 'react-router-dom';
import '../components/LoginView.css';

const LoginPage = () => {
  const { login, loading, error } = useLoginController();
  const navigate = useNavigate();

  const handleLogin = async (data: { username: string; password: string }) => {
    try {
      await login(data);
      navigate('/dashboard');
    } catch {
      // error sudah ditangani
    }
  };

  return <LoginView onSubmit={handleLogin} loading={loading} error={error} />;
};

export default LoginPage; // HARUS DEFAULT EXPORT!
