
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage.service';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const employee = storageService.getEmployee();

  const handleLogout = () => {
    storageService.clearAuth();
    navigate('/login', { replace: true });
  };

  if (!employee) {
    return <div className="text-center py-20">Loading user data...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-700">
            Selamat Datang, {employee.name}!
          </h1>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium"
          >
            Logout
          </button>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-xl">
            <p className="text-sm text-gray-600">Perusahaan</p>
            <p className="text-xl font-bold text-blue-700">
              {employee.company?.name || '-'}
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl">
            <p className="text-sm text-gray-600">Toko</p>
            <p className="text-xl font-bold text-green-700">
              {employee.store?.name || '-'}
            </p>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl">
            <p className="text-sm text-gray-600">Role</p>
            <p className="text-xl font-bold text-purple-700 capitalize">
              {employee.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage; // HARUS DEFAULT EXPORT!
