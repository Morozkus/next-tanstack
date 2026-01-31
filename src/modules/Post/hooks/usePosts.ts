import { postClient } from "@/src/shared/api/PostClient"
import { Post } from "@/src/shared/types/Post"
import { useMutation, useQueryClient, useSuspenseInfiniteQuery, useSuspenseQuery } from "@tanstack/react-query"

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
        }
    })

    const invalidate = () => queryClient.invalidateQueries<string[]>({ queryKey })

    const updateMutation = useMutation({
        mutationFn: ({ updatedPost }: { updatedPost: Post }) => postClient.update(updatedPost.id, updatedPost),
        onMutate: async ({updatedPost}, context) => {
    
        await context.client.cancelQueries({ queryKey })

        const previousPosts = context.client.getQueryData<Post[]>(queryKey)

        context.client.setQueryData<Post[]>(queryKey, (old) => old?.map((post) => post.id === updatedPost.id ? updatedPost : post))

        return { previousPosts }
    },
    onError: (_, __, onMutateResult, context) => {
        context.client.setQueryData(['todos'], onMutateResult?.previousPosts)
    },
    })

    const deleteMutation = useMutation({
    mutationFn: (id: number) => postClient.delete(id),
    onMutate: async (removingPostId, context) => {
    
        await context.client.cancelQueries({ queryKey })

        const previousPosts = context.client.getQueryData<Post[]>(queryKey)

        context.client.setQueryData<Post[]>(queryKey, (old) => old?.filter((post) => post.id !== removingPostId))

        return { previousPosts }
    },
    onError: (_, __, onMutateResult, context) => {
        context.client.setQueryData(['todos'], onMutateResult?.previousPosts)
    },
    })
    if (error) throw error

    return {
        posts: data.pages.flat(1),
        config,
        
        invalidate,
        update: updateMutation.mutate,
        remove: deleteMutation.mutate,
    }
}