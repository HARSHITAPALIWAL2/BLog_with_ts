import { useState, useEffect } from 'react'
import { getBlogById } from '../api/blogApi'
import type { Blog } from '../types'

const useBlog = (id: string) => {
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true)
        const response = await getBlogById(id)
        setBlog(response.data)
      } catch (err) {
        setError('Blog load nahi hua')
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [id]) // id change ho toh dobara fetch karo

  return { blog, loading, error }
}

export default useBlog