import { CgPassword } from "react-icons/cg";
import { LoginUserContext } from "../contexts/LoginContext";
import { useState } from "react";

export const LoginProvider = ({children}) => {
    const [LoginUser, setLoginUser] = useState(
        [
            {
                name: 'Admin',
                email: 'admin@gmail.com',
                password: 12345678,

            }

        ]
    )

    return (
        <div>
            <LoginUserContext.Provider value={{LoginUser, setLoginUser}}>
                {children}
            </ LoginUserContext.Provider>
        </div>
    )
}