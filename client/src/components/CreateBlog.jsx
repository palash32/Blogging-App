import { useState } from 'react';
import { useBlogStore } from '../store/blogStore';
import { useNavigate } from 'react-router-dom';

const CreateBlog = () => {
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [error, setError] = useState(null);
  const { createBlog, loading } = useBlogStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required');
      return;
    }

    const result = await createBlog(formData.title, formData.content);

    if (result.success) {
      setFormData({ title: '', content: '' });
      navigate('/');
    } else {
      setError(result.error);
    }
  };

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
              form="create-blog-form"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 hover:shadow-md active:scale-95 transition-all duration-200 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg mb-6 animate-in fade-in duration-300">
            <span className="text-red-600 text-lg">⚠</span>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form id="create-blog-form" onSubmit={handleSubmit} className="space-y-6">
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

export default CreateBlog;
