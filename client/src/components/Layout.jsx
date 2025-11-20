import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Layout = ({ children }) => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (email) => {
    if (!email) return 'U';
    return email.split('@')[0].substring(0, 2).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-opacity">
            <span className="text-lg font-medium text-gray-900">Blogger</span>
          </Link>

          <nav className="flex items-center gap-8">
            <Link
              to="/"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/chat"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium"
            >
              Chat
            </Link>
            {isAuthenticated && (
              <Link
                to="/create"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium"
              >
                Create
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center hover:bg-blue-200 transition-colors cursor-default">
                    {getInitials(user?.email)}
                  </div>
                  <span className="text-sm text-gray-600 hidden sm:inline max-w-[150px] truncate">
                    {user?.email}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 hover:shadow-md active:scale-95 transition-all duration-200"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {children}
      </main>
    </div>
  );
};

export default Layout;
