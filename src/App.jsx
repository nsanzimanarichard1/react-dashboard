import Header from './dashboard/Header/Header';
import SiderBar from './dashboard/SiderBar/SiderBar';
import { ProductProvider } from './Provider/productProvider';
// import ProductsPage from './components/productsPage';
import { UsersProvider } from './Provider/userProvider';
import Dashboard from './dashboard/Dashboard';
import { LoginProvider } from './Provider/loginUserProvider';
import { ThemechangerProvider } from './components/theme/ToggleTheme';
function App() {
  return (
    <div className=''>
      <ThemechangerProvider>
        <UsersProvider>
          <ProductProvider>
            <LoginProvider >
            <Header />
            <div className='flex'>
              <SiderBar />  
              <Dashboard />
              
            </div>
            </LoginProvider>
          </ProductProvider>
        </UsersProvider>
      </ThemechangerProvider>
    </div>
  );
}

export default App;
