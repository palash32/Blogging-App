import { useState, useEffect } from 'react';
import { useBlogStore } from '../store/blogStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate, useParams, Link } from 'react-router-dom';

const BlogView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { blogs, loading, fetchBlogs } = useBlogStore();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    if (blogs.length === 0) {
      fetchBlogs();
    }
  }, [blogs.length, fetchBlogs]);

  useEffect(() => {
    const foundBlog = blogs.find(b => b.id === parseInt(id));
    setBlog(foundBlog);
  }, [blogs, id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isAuthor = blog && user && blog.user_id === user.id;

  if (loading && !blog) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-3 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📝</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Blog not found</h3>
        <p className="text-sm text-gray-600 mb-6">The blog you're looking for doesn't exist</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 hover:shadow-md active:scale-95 transition-all duration-200"
        >
          Go back to blogs
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm flex items-center gap-2"
          >
            ← Back
          </button>
          {isAuthor && (
            <div className="flex gap-3">
              <Link
                to={`/edit/${blog.id}`}
                className="px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium text-sm"
              >
                Edit
              </Link>
            </div>
          )}
        </div>

        <article className="space-y-8">
          <div>
            <h1 className="text-4xl font-medium text-gray-900 mb-4">
              {blog.title}
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-semibold flex items-center justify-center text-xs">
                  {blog.authorEmail?.charAt(0).toUpperCase()}
                </div>
                <span>{blog.authorEmail}</span>
              </div>
              <span>•</span>
              <time>{formatDate(blog.created_at)}</time>
            </div>
          </div>

          <div className="h-px bg-gray-200" />
          <div className="prose prose-sm max-w-none">
            <p className="text-base text-gray-800 leading-relaxed whitespace-pre-wrap">
              {blog.content}
            </p>
          </div>
        </article>
      </div>
    </main>
  );
};

export default BlogView;
