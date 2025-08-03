import { UserContext } from "../contexts/userContext";
import { useContext } from "react";

export const useUsers = () =>{
    const context= useContext(UserContext);
    if(!context){
        throw new Error('the context is not declared')
    }

    return context
 }
