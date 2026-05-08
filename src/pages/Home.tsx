import useBlogs from '../hooks/useBlogs'
import BlogCard from '../components/BlogCards'

function Home() {
  const { blog, loading, error } = useBlogs('')

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Blogs load ho rahe hai...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Latest Blogs 📝</h1>
      {!blog ? (
        <p className="text-gray-500">Abhi koi blog nahi hai</p>
      ) : (
        <BlogCard blog={blog} />
      )}
    </div>
  )
}

export default Home