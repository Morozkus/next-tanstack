import { userClient } from "@/src/shared/api/UserClient"
import { User } from "@/src/shared/types/User"
import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query"

const queryKey = ["users", "all"]

export const useUsers = () => {
    const queryClient = useQueryClient()

    const { data, error } = useSuspenseQuery({queryKey, queryFn: () => userClient.getAll()})

    const invalidate = () => queryClient.invalidateQueries<string[]>({ queryKey })

    const updateMutation = useMutation({
        mutationFn: ({ updatedUser }: { updatedUser: User }) => userClient.update(updatedUser.id, updatedUser),
        onSuccess: (_, {updatedUser}) => {
            queryClient.invalidateQueries({ queryKey })
                .finally(() => queryClient.setQueryData<User[]>(queryKey, (oldUsers) => oldUsers?.map((user) => user.id === updatedUser.id ? updatedUser : user)))
        },
    })

    const deleteMutation = useMutation({
        mutationFn: (id: number) => userClient.delete(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey })
                .finally(() => queryClient.setQueryData<User[]>(queryKey, (oldUsers) => oldUsers?.filter((user) => user.id !== id )))
        },
    })


    if (error) throw error

    return {
        users: data,
        
        invalidate,
        update: updateMutation.mutate,
        remove: deleteMutation.mutate,
    }
}