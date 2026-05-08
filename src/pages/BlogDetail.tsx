import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import useBlog from '../hooks/useBlogs'

function BlogDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { blog, loading, error } = useBlog(id!)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500">Blog load ho raha hai...</p>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">

      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="text-blue-500 mb-6 hover:underline"
      >
        ← Wapas jao
      </button>

      {/* Title */}
      <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>

      {/* Author aur date */}
      <div className="flex gap-4 text-gray-500 text-sm mb-6">
        <p>By {(blog as any).author?.name ?? 'Unknown'}</p>
        <p>{new Date(blog.createdAt ?? '').toLocaleDateString('hi-IN')}</p>
      </div>

      {/* Tags */}
      <div className="flex gap-2 mb-8">
        {blog.tags?.map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Pura content */}
      <p className="text-gray-800 leading-relaxed">{blog.content ?? 'Content not available'}</p>

    </div>
  )
}

export default BlogDetail