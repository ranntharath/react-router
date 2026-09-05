import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProductPage from "./pages/ProductPage"
import AboutPage from "./pages/AboutPage"
import Navbar from "./components/Navbar"
import ProductDetail from "./pages/ProductDetail"
import Create from "./pages/Create"

function App() {
  return (
   <>
    <Navbar/>

     <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/product' element={<ProductPage/>} />
      <Route path='/about' element={<AboutPage/>} />
      <Route path="/create" element={<Create/>} />
      <Route path='/product/:id' element={<ProductDetail/>} />
    </Routes>
   </>
  )
}

export default App