import React from 'react'

const Layout = ({children}) => {
  return (
           <div className='flex h-screen flax-col'>
                      <Header />
                      <div className='flex'>
                <SiderBar />
                {children}
                      </div> 
                  </div>
  )
}

export default Layout