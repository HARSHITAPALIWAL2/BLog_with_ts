import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { createBlog } from '../api/blogApi'
import { useNavigate } from 'react-router-dom'

// Validation schema
const createBlogSchema = z.object({
  title: z.string().min(3, 'Title kam se kam 3 letters ka hona chahiye'),
  content: z.string().min(10, 'Content kam se kam 10 letters ka hona chahiye'),
  tags: z.string().min(1, 'Kam se kam ek tag daalo'),
})

type CreateBlogForm = z.infer<typeof createBlogSchema>

function CreateBlog() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateBlogForm>({
    resolver: zodResolver(createBlogSchema),
  })

  const onSubmit = async (data: CreateBlogForm) => {
    try {
      // tags string ko array mein convert karo
      // "react, typescript, node" → ["react", "typescript", "node"]
      const tagsArray = data.tags.split(',').map((tag) => tag.trim())

      await createBlog({
        title: data.title,
        content: data.content,
        tags: tagsArray,
      })

      // blog ban gaya — home pe jao
      navigate('/')
    } catch (err) {
      console.error('Blog nahi bana:', err)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">

      {/* Header */}
      <h1 className="text-3xl font-bold mb-8">Naya Blog Likho ✍️</h1>

      <div className="flex flex-col gap-6">

        {/* Title */}
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            {...register('title')}
            placeholder="Blog ka title likho..."
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <textarea
            {...register('content')}
            placeholder="Blog likho yahan..."
            rows={8}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
          )}
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Tags
            <span className="text-gray-400 font-normal ml-2">
              (comma se alag karo — react, typescript)
            </span>
          </label>
          <input
            {...register('tags')}
            placeholder="react, typescript, node"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.tags && (
            <p className="text-red-500 text-sm mt-1">{errors.tags.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {isSubmitting ? 'Ban raha hai...' : 'Publish Karo 🚀'}
          </button>

          <button
            onClick={() => navigate('/')}
            className="border px-6 py-2 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  )
}

export default CreateBlog