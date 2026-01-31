import { postClient } from "@/src/shared/api/PostClient"
import { Post } from "@/src/shared/types/Post"
import { InfiniteData, QueryClient, useMutation, useQueryClient, useSuspenseInfiniteQuery, useSuspenseQuery } from "@tanstack/react-query"

const queryKey = ["posts", "infinite"]

export const usePosts = () => {
    const queryClient = useQueryClient()

    const {data, error, ...config} = useSuspenseInfiniteQuery({
        queryKey, 
        queryFn: ({pageParam}) => postClient.getAll(pageParam), 
        initialPageParam: 1, 
        getNextPageParam: (lastPage, _, param) => {
            if (lastPage.length === 0) return undefined
            
            return param + 1
        },
    })

    const invalidate = () => queryClient.invalidateQueries<string[]>({ queryKey })

    const updateMutation = useMutation({
        mutationFn: ({ updatedPost }: { updatedPost: Post }) => 
            postClient.update(updatedPost.id, updatedPost),
        
        onMutate: async ({ updatedPost }) => {
            await queryClient.cancelQueries({ queryKey })

            const previousData = queryClient.getQueryData<InfiniteData<Post[]>>(queryKey)

            queryClient.setQueryData<InfiniteData<Post[]>>(queryKey, (old) => {
                if (!old) return old
                
                return {
                    ...old,
                    pages: old.pages.map((page) =>
                        page.map((post) => 
                            post.id === updatedPost.id ? updatedPost : post
                        )
                    ),
                }
            })

            return { previousData }
        },
        
        onError: (_, __, context) => {
            if (context?.previousData) {
                queryClient.setQueryData(queryKey, context.previousData)
            }
        },
    })

    const deleteMutation = useMutation({
        mutationFn: (id: number) => postClient.delete(id),
        
        onMutate: async (removingPostId) => {
            await queryClient.cancelQueries({ queryKey })

            const previousData = queryClient.getQueryData<InfiniteData<Post[]>>(queryKey)

            queryClient.setQueryData<InfiniteData<Post[]>>(queryKey, (old) => {
                if (!old) return old
                
                return {
                    ...old,
                    pages: old.pages.map((page) =>
                        page.filter((post) => post.id !== removingPostId)
                    ),
                }
            })

            return { previousData }
        },
        
        onError: (_, __, context) => {
            if (context?.previousData) {
                queryClient.setQueryData(queryKey, context.previousData)
            }
        },
    })

    const deleteMutationWithError = useMutation({
        mutationFn: (id: number) => postClient.deleteWithError(id),
        
        onMutate: async (removingPostId) => {
            await queryClient.cancelQueries({ queryKey })

            const previousData = queryClient.getQueryData<InfiniteData<Post[]>>(queryKey)

            queryClient.setQueryData<InfiniteData<Post[]>>(queryKey, (old) => {
                if (!old) return old
                
                return {
                    ...old,
                    pages: old.pages.map((page) =>
                        page.filter((post) => post.id !== removingPostId)
                    ),
                }
            })

            return { previousData }
        },
        
        onError: (_, __, context) => {
            if (context?.previousData) {
                queryClient.setQueryData(queryKey, context.previousData)
            }
        },
    })

    if (error) throw error

    return {
        posts: data.pages.flat(1),
        config,
        
        invalidate,
        update: updateMutation.mutate,
        remove: deleteMutation.mutate,
        removeWithError: deleteMutationWithError.mutate
    }
}

export const prefetchInfinitePosts = (queryClient: QueryClient) => {
    return queryClient.prefetchInfiniteQuery({
    queryKey: ['posts', 'infinite'],
    queryFn: ({ pageParam }) => postClient.getAll(pageParam),
    initialPageParam: 1,
  })
}