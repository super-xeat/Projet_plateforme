import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Register from './pages/Register';
import AuthProvider from './context/AuthContext';
import Login from './pages/Login';
import Accueil from './pages/Accueil';
import Navbar from './components/Navbar';
import Profil from './pages/Profil';
import AdminLayout from './layouts/AdminLayout';
import Catalogue from './components/Catalogue';
import ProductCard from './components/ProductCard';
import PanierVide from './components/PanierVide';
import Panier from './components/Panier';
import './app.css'


function Main() {
  return(
    <>
      <a href="#contenu" className="lien_evitement">Aller au contenu</a>
      <Navbar/>
      <main id="contenu" tabIndex={-1}>
        <Outlet/>
      </main>
    </>
  )
}

export default function App() {

  return(
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route element={<Main/>}>
            <Route path='/' element={<Accueil/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/profil' element={<Profil onMode={'client'}/>}/>
            <Route path='/catalogue' element={<Catalogue/>}/>
            <Route path='/catalogue/:id_categorie' element={<Catalogue/>}/>     
            <Route path='/product_card/:id_product' element={<ProductCard/>}/>
            <Route path='/panier' element={<Panier/>}/>
            <Route path='/panier_vide' element={<PanierVide/>}/>
          
          </Route>

          
          <Route path='/admin' element={<AdminLayout/>}/>
          

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}