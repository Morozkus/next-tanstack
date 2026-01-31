import { User } from "@/src/shared/types/User";
import { createContext, useContext } from "react";

const Context = createContext<{users: User[]}>({users: []})

const useUserInitialDataContext = () => useContext(Context)

const UserInitialDataContextProvider = Context.Provider

export {
    useUserInitialDataContext,
    UserInitialDataContextProvider
}