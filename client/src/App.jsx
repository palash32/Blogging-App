import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import PageTransition from './components/PageTransition';
import Auth from './components/Auth';
import BlogList from './components/BlogList';
import BlogView from './components/BlogView';
import CreateBlog from './components/CreateBlog';
import EditBlog from './components/EditBlog';
import ChatAgent from './components/ChatAgent';
import { useAuthStore } from './store/authStore';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

const App = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Layout>
        <PageTransition>
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogView />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Auth />} />
            <Route 
              path="/create" 
              element={
                <ProtectedRoute>
                  <CreateBlog />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/edit/:id" 
              element={
                <ProtectedRoute>
                  <EditBlog />
                </ProtectedRoute>
              } 
            />
            <Route path="/chat" element={<ChatAgent />} />
          </Routes>
        </PageTransition>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
