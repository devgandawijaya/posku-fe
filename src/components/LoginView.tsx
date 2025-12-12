import { useState } from 'react';

interface LoginViewProps {
  onSubmit: (data: { username: string; password: string }) => void;
  loading?: boolean;
  error?: string | null;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onSubmit,
  loading = false,
  error = null,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    onSubmit({ username: username.trim(), password });
  };

  return (
    <div className="body-wrapper">
      <div className="container">
        {/* Sidebar Kiri */}
        <div className="sidebar">
          <div className="logo">
            <i className="fas fa-store"></i>
            <h1>POSKU</h1>
            <p>
              UMKM-Up
              <br />
              <em>Point of Sale</em>
            </p>
          </div>
        </div>

        {/* Form Login */}
        <div className="login-box">
          <div className="login-header">
            <i className="fas fa-store"></i>
            <h2>POSKU</h2>
            <p>Great POS Business</p>
          </div>

          <h3 style={{ textAlign: 'center', marginBottom: '25px', color: '#333' }}>
            Masuk ke Akun Anda
          </h3>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <div className="input-wrapper">
                <i className="fas fa-user"></i>
                <input
                  type="text"
                  placeholder="Email / Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <i className="fas fa-lock"></i>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-login" disabled={loading}>
              <i className="fas fa-sign-in-alt"></i>
              {loading ? 'Memproses...' : 'MASUK'}
            </button>
          </form>

          <div className="test-account">
            Demo Account :
            <br />
            <strong>admin@gmail.com / it291092</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

