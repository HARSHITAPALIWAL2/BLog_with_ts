import type { Blog } from '../types'
import { useNavigate } from 'react-router-dom'

interface BlogCardProps {
  blog: Blog & { author?: { name: string } }
}

function BlogCard({ blog }: BlogCardProps) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/blog/${blog.id}`)}
      className="border rounded-lg p-4 cursor-pointer hover:shadow-lg transition"
    >
      <h2 className="text-xl font-bold mb-2">{blog.title}</h2>
      <p className="text-gray-500 text-sm mb-3">By {blog.author?.name ?? 'Unknown'}</p>
      <p className="text-gray-700">{blog.content??"".slice(0, 100)}...</p>
      <div className="flex gap-2 mt-3">
        {blog.tags?.map((tag) => (
          <span key={tag} className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
            {tag}
          </span>
        ))}
      </div>
      <p className="text-gray-400 text-xs mt-3">
        {new Date(blog.createdAt ?? '').toLocaleDateString('hi-IN')}
      </p>
    </div>
  )
}

export default BlogCard