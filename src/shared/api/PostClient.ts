import { Post } from "@/src/shared/types/Post"

const API_URL = 'https://jsonplaceholder.typicode.com'

const postFetcher = (url: string, init?: RequestInit) => fetch(API_URL + (url.startsWith("/") ? url : "/" + url), init)

export type CreatePostDto = Omit<Post, 'id'>
export type UpdatePostDto = Partial<CreatePostDto>

const PostClient = () => ({
  getAll: async (page: number): Promise<Post[]> => {

    const response = await postFetcher(`/posts?_page=${page}&_limit=25`)

    if (!response.ok) throw new Error('Failed to postFetcher posts')

    return response.json()
  },

  getById: async (id: number): Promise<Post> => {

    const response = await postFetcher(`/posts/${id}`)

    if (!response.ok) throw new Error('Post not found')

    return response.json()
  },

  getByUserId: async (userId: number): Promise<Post[]> => {

    const response = await postFetcher(`/posts?userId=${userId}`)

    if (!response.ok) throw new Error('Failed to postFetcher user posts')

    return response.json()
  },

  create: async (data: CreatePostDto): Promise<Post> => {

    const response = await postFetcher(`/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) throw new Error('Failed to create post')
        
    return response.json()
  },

  update: async (id: number, data: UpdatePostDto): Promise<Post> => {

    const response = await postFetcher(`/posts/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) throw new Error('Failed to update post')

    return response.json()
  },

  deleteWithError: (id: number): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        reject(new Error('Failed to delete post'))
      }, 1000)
    })
  },

  delete: async (id: number): Promise<void> => {

    const response = await postFetcher(`/posts/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) throw new Error('Failed to delete post')
  },
})

export const postClient = PostClient()