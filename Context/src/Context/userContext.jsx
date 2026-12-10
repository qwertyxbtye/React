import { useState } from "react";
import { createContext } from "react";

export const userContext = createContext({})

export const UserProvider = ({children}) => {
    const [userName,setUserName] = useState('John')
    const [userEmail,setUserEmail] = useState('john@ex.com')
    const [userAge,setUserAge] = useState(22)
    
    return (
        <userContext.Provider value={{ userName, userEmail, userAge, setUserName,setUserEmail, setUserAge }}>
            {children}
        </userContext.Provider>
    )
}