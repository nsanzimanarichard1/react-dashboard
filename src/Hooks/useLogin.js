import { LoginUserContext } from "../contexts/LoginContext";

import { useState, useContext } from "react";

export const useLogin = () => {
    const context = useContext(LoginUserContext)

    if(!context){
        throw new Error("uselogin hook should be inside function body");
        
    }

    return context;
}
