import { useEffect, useState } from 'react';
import { useBlogStore } from '../store/blogStore';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';

const BlogList = () => {
  const { blogs, loading, error, fetchBlogs, deleteBlog } = useBlogStore();
  const { user } = useAuthStore();
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return;
    }

    setDeletingId(id);
    const result = await deleteBlog(id);
    setDeletingId(null);

    if (!result.success) {
      alert(result.error);
    }
  };

  const isAuthor = (blog) => {
    return user && blog.user_id && blog.user_id === user.id;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
            <div className="space-y-2 mb-4">
              <div className="h-3 bg-gray-200 rounded" />
              <div className="h-3 bg-gray-200 rounded w-5/6" />
              <div className="h-3 bg-gray-200 rounded w-4/6" />
            </div>
            <div className="h-3 bg-gray-200 rounded w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-lg">
        <span className="text-red-600 text-lg">⚠</span>
        <p className="text-sm text-red-700">{error}</p>
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📝</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No blogs yet</h3>
        <p className="text-sm text-gray-600 mb-6">Be the first to share your story</p>
        <Link
          to="/create"
          className="inline-block px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 hover:shadow-md active:scale-95 transition-all duration-200"
        >
          Create First Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-medium text-gray-900 mb-2">Explore Blogs</h1>
          <p className="text-base text-gray-600">Discover stories from our community</p>
        </div>
        <Link
          to="/create"
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 hover:shadow-md active:scale-95 transition-all duration-200"
        >
          Create Blog
        </Link>
      </div>

      <div className="space-y-4">
        {blogs.map((blog) => (
          <article
            key={blog.id}
            className="group bg-white rounded-lg p-6 hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 hover:border-gray-200 flex flex-col"
          >
            <div className="flex items-start justify-between gap-4">
              <Link
                to={`/blog/${blog.id}`}
                className="flex-1 min-w-0"
              >
                <div className="space-y-2">
                  <h2 className="text-lg font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {blog.title}
                  </h2>

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {blog.content}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-gray-500 pt-2">
                    <span className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-semibold">
                        {blog.authorEmail?.charAt(0).toUpperCase()}
                      </div>
                      <span className="truncate">{blog.authorEmail}</span>
                    </span>
                    <span>•</span>
                    <time>{formatDate(blog.created_at)}</time>
                  </div>
                </div>
              </Link>

              {isAuthor(blog) && (
                <div className="flex gap-2 flex-shrink-0">
                  <Link
                    to={`/edit/${blog.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="px-3 py-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-all duration-200"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete(blog.id);
                    }}
                    disabled={deletingId === blog.id}
                    className="px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deletingId === blog.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
