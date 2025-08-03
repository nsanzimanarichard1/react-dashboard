import { useState } from "react";
import { ProductContext} from "../contexts/ProductContext";

export const ProductProvider = ({children}) =>{
const[productsList, setProductList] =useState(

     [   
    {
      name: "MacBook",
      type: "Laptop",
      status: "In Stock",
      date: "12 Jul, 2024"
    },
    {
      name: "HP EliteBook",
      type: "Laptop",
      status: "Assigned",
      date: "15 Jul, 2024"
    },
        {
      name: "Iphone",
      type: "Phone",
      status: "Low Stock",
      date: "12 Jul, 2024"
    },
    {
      name: "HP EliteBook",
      type: "Laptop",
      status: "Assigned",
      date: "15 Jul, 2024"
    },
        {
      name: "MacBook",
      type: "Laptop",
      status: "In Stock",
      date: "10 Jul, 2024"
    },
    {
      name: "HP EliteBook",
      type: "Laptop",
      status: "Un Assigned",
      date: "15 Jul, 2024"
    }
 ])
return (

    <div>
        <ProductContext.Provider value={{productsList, setProductList}}>
            {children}

        </ ProductContext.Provider>
    </div>
)



}