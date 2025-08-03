import { ProductContext } from "../contexts/ProductContext";
import { useContext } from "react";

export const userProducts =()=>{
    
    const context= useContext(ProductContext)
        
        if(!context){
            throw new Error("the     use product  must on ly  be used under  product prodivider");
            
        }
        return context;
};
