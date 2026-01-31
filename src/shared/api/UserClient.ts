import { User } from "@/src/shared/types/User"

const API_URL = 'https://jsonplaceholder.typicode.com'

const userFetcher = (url: string, init?: RequestInit) => fetch(API_URL + (url.startsWith("/") ? url : "/" + url), init)

type CreateUserDto = Omit<User, 'id'>
type UpdateUserDto = Partial<CreateUserDto>

const UserClient = () => {
    return {
        getAll: async (page?: number): Promise<User[]> => {
            const response = await userFetcher(`/users` + (page ? `_page=${page}&_limit=5` : ""))

            if (!response.ok) throw new Error('Failed to fetch users')

            return response.json()
        },

        getById: async (id: number): Promise<User> => {
            const response = await userFetcher(`/users/${id}`)

            if (!response.ok) throw new Error('User not found')

            return response.json()
        },

        create: async (data: CreateUserDto): Promise<User> => {
            const response = await userFetcher(`/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (!response.ok) throw new Error('Failed to create user')

            return response.json()
        },

        update: async (id: number, data: UpdateUserDto): Promise<User> => {
            const response = await fetch(`${API_URL}/users/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (!response.ok) throw new Error('Failed to update user')

            return response.json()
        },

        delete: async (id: number): Promise<void> => {
            const response = await userFetcher(`/users/${id}`, {
                method: 'DELETE',
            })

            if (!response.ok) throw new Error('Failed to delete user')
        },
    }
}

export const userClient = UserClient()