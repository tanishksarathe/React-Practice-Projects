import { createContext, useState } from "react"

export const UserContext = createContext();

const ContextFile = ({children}) => {

    const [user, setUser] = useState("Tanishk");

    return (
    <>
    <UserContext.Provider value={{user, setUser}}>
        {children}
    </UserContext.Provider>
    </>
  )
}

export default ContextFile
