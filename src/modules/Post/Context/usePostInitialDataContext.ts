import { Post } from "@/src/shared/types/Post";
import { createContext, useContext } from "react";

const Context = createContext<{posts: Post[]}>({posts: []})

const usePostInitialDataContext = () => useContext(Context)

const PostInitialDataContextProvider = Context.Provider

export {
    usePostInitialDataContext,
    PostInitialDataContextProvider
}