import Header from './dashboard/Header/Header';
import SiderBar from './dashboard/SiderBar/SiderBar';
import { ProductProvider } from './Provider/productProvider';
// import ProductsPage from './components/productsPage';
import { UsersProvider } from './Provider/userProvider';
import Dashboard from './dashboard/Dashboard';
import { LoginProvider } from './Provider/loginUserProvider';
import { ThemechangerProvider } from './components/theme/ToggleTheme';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductPage from './components/Page/ProductPage';
import UserPage from './components/Page/UserPage';
import AssignmentPage from './components/Page/AssignmentPage';
import LoginUserPage from './components/Page/LoginUserPage';
import AfterLogin from './components/Page/AfterLogin';


const AfterLogin = () => {
  return (
     <Router>
    <div className=''>
      <ThemechangerProvider>
        <UsersProvider>
          <ProductProvider>
            <LoginProvider >
              <div className='flex h-screen'>
                  <Header />
                  <div>
                        <SiderBar />
                        <div className=''>
                          {/* setting routes */}
                          <Routes>
                            <Route path="/" element={< LoginUserPage/>}/>
                            <Route path="/dashboard" element= {<Dashboard />} />
                            <Route path="/users" element= {< UserPage/>}/>
                            <Route path="/products" element={<ProductPage />}/>
                            <Route path="/assignment" element={<AssignmentPage />}/>
                          </Routes>
                        </div>
                  </div> 
              </div>
            </LoginProvider>
          </ProductProvider>
        </UsersProvider>
      </ThemechangerProvider>
    </div>
    </Router>
  )
}

export default AfterLogin