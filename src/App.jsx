import Header from './dashboard/Header/Header';
import SiderBar from './dashboard/SiderBar/SiderBar';
import { ProductProvider } from './Provider/productProvider';
// import ProductsPage from './components/productsPage';
import { UsersProvider } from './Provider/userProvider';
import UserDashboard from './dashboard/userDashboard';
import Dashboard from './dashboard/Dashboard'

import { LoginProvider } from './Provider/loginUserProvider';
import { ThemechangerProvider } from './components/theme/ToggleTheme';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductPage from './components/Page/ProductPage';
import UserPage from './components/Page/UserPage';
import AssignmentPage from './components/Page/AssignmentPage';
import LoginUserPage from './components/Page/LoginUserPage';



function App() {
  return (
    // 
  
        <div className='overflow-hidden'>
          <ThemechangerProvider>
            <UsersProvider>
              <ProductProvider>
                <LoginProvider >
                 
                 
                
                            <Routes>
                                <Route path="/" element={< LoginUserPage />}/>
                                <Route path="/dashboard" element= {<UserDashboard />}>
                                  <Route index element= {<Dashboard />}/>
                                  <Route path="users" element= {< UserPage/>}/>
                                  <Route path="products" element={<ProductPage />}/>
                                  <Route path="assignment" element={<AssignmentPage />}/> 
                               </Route>
                            </Routes>
                   
                </LoginProvider>
              </ProductProvider>
            </UsersProvider>
          </ThemechangerProvider>
        </div>
    
  );
}

export default App;
