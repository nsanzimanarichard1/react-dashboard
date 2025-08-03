import React, { children, createContext } from 'react'
import { useContext } from 'react'

export const UserContext = createContext();
  // Custom hooks to access contexts
const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};
export const contextList = ({children} ) =>{


    const users = [
    {
    name: 'Admin',
    email: 'admin@ihuza.com',
    role: 'Admin',
    status:'Active'
  }, 
   { name: 'Jhon',
    email: 'jhon@ihuza.com',
    role: 'receptionist',
    status:'Active'
  },
 { name: 'Didier',
    email: 'dideir@ihuza.com',
    role: 'director',
     status:'Inactive'
  },
 { name: 'Omar',
    email: 'omar@ihuza.com',
    role: 'marketing manager',
     status:'Active'
  },
 { name: 'Fidele',
    email: 'fidele@ihuza.com',
    role: 'CEO',
     status:'Active'
  }
];


}


return (
    <UserContext.Provider value = {{users}}>
        {children}
    </UserContext.Provider>
)


