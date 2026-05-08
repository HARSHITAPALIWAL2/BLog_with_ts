import axiosInstance from './axios'
import {type ApiResponse } from '../types/index'

// sabhi blogs fetch karo
export const getAllBlogs = async (): Promise<ApiResponse<any[]>> => {
  const response = await axiosInstance.get('/blogs')
  return response.data
}

// ek specific blog fetch karo — id se
export const getBlogById = async (id: string): Promise<ApiResponse<any>> => {
  const response = await axiosInstance.get(`/blogs/${id}`)
  return response.data
}

// naya blog create karo
export const createBlog = async (
  data: Omit<any, 'id' | 'author' | 'createdAt'>
): Promise<ApiResponse<any>> => {
  const response = await axiosInstance.post('/blogs', data)
  return response.data
}

// blog delete karo
export const deleteBlog = async (id: string): Promise<ApiResponse<null>> => {
  const response = await axiosInstance.delete(`/blogs/${id}`)
  return response.data
}