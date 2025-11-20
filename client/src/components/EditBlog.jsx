import { useState, useEffect } from 'react';
import { useBlogStore } from '../store/blogStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate, useParams } from 'react-router-dom';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { blogs, loading, error, updateBlog, fetchBlogs } = useBlogStore();
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [formError, setFormError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (blogs.length === 0) {
      fetchBlogs();
    }
  }, [blogs.length, fetchBlogs]);

  useEffect(() => {
    const blog = blogs.find(b => b.id === parseInt(id));
    if (blog) {
      if (!user || blog.user_id !== user.id) {
        navigate('/');
        return;
      }
      setFormData({ title: blog.title, content: blog.content });
    }
  }, [blogs, id, user, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFormError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.title.trim() || !formData.content.trim()) {
      setFormError('Title and content are required');
      return;
    }

    setSaving(true);
    const result = await updateBlog(parseInt(id), formData.title, formData.content);
    setSaving(false);

    if (result.success) {
      navigate('/');
    } else {
      setFormError(result.error);
    }
  };

  const blog = blogs.find(b => b.id === parseInt(id));

  if (loading && blogs.length === 0) {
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

  if (!user || blog.user_id !== user.id) {
    return null;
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
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium text-sm"
            >
              Discard
            </button>
            <button
              type="submit"
              form="edit-blog-form"
              disabled={saving}
              className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 hover:shadow-md active:scale-95 transition-all duration-200 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>

        {(formError || error) && (
          <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg mb-6 animate-in fade-in duration-300">
            <span className="text-red-600 text-lg">⚠</span>
            <p className="text-sm text-red-700">{formError || error}</p>
          </div>
        )}

        <form id="edit-blog-form" onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Blog title"
            className="w-full text-4xl font-medium text-gray-900 placeholder-gray-300 outline-none border-none bg-transparent"
          />
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="20"
            placeholder="Tell your story..."
            className="w-full text-base text-gray-800 leading-relaxed placeholder-gray-400 outline-none border-none resize-none bg-transparent"
          />
        </form>
      </div>
    </main>
  );
};

export default EditBlog;
