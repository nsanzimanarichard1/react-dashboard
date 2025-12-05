import React, {useContext, useState} from "react";
import { UserContext } from "../contexts/userContext";



export const UsersProvider = ({children}) =>{
    const [users, setUsers]= useState(
    [
    {
    name: "John Smith",
    email: "johnsmith@ihuza.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2 hours ago",
    password: 12345678
  },
  {
    name: "Richard Nsanzimana",
    email: "nsanzimanarichard1@gmail.com",
    role: "Manager",
    status: "Active",
    lastLogin: "5 hours ago",
    password: 12345678
  },
  {
    name: "Michael Brown",
    email: "mbrown@com",
    role: "Staff",
    status: "Active",
    lastLogin: "1 day ago",
    password: 87654321
  },
  {
    name: "Emily Davis",
    email: "emilyd@ihuza.com",
    role: "Staff",
    status: "Inactive",
    lastLogin: "3 days ago",
    password: 98765432
  },
  {
    name: "David Wilson",
    email: "dwilson@ihuza.com",
    role: "Staff",
    status: "Active",
    lastLogin: "6 hours ago",
    password: 90876543
  },
  {
    name: "Lisa Anderson",
    email: "lisaa@ihuza.com",
    role: "Manager",
    status: "Active",
    lastLogin: "30 min ago",
    password: 23456789
  },
  {
    name: "Robert Taylor",
    email: "rtaylor@ihuza.com",
    role: "Staff",
    status: "Active",
    lastLogin: "2 days ago",
    password: 34567890
  }
    ]
)

return (
    <div>
        <UserContext.Provider value={{users, setUsers}}>
            {children}
        </UserContext.Provider>
    </div>
)
}