
import './App.css'
import { Routes, Route } from 'react-router-dom';
import Navbar from '../src/Component/Navbar/Navbar'
import Home from '../src/Pages/Home'
import Collection from './Pages/Collection';
import Search from './Component/Search';
import Product from './Pages/Product';
function App() {

  return (
    <>
      <Navbar />
      <Search />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/collection" element={<Collection />}></Route>
      </Routes>
    </>
  )
}

export default App
