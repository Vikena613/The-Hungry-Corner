import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Foods from "./pages/Foods"
import Food from "./pages/Food"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Navbar  from "./components/Navbar"
import Footer from "./components/Footer"

function App() {

  return (
    <BrowserRouter>
    <Navbar/> 
      <Routes>
        <Route path="/" element={ <Home />} />
        <Route path="/foods" element={ <Foods />} />
        <Route path="/food/:id" element={ <Food /> } />
        <Route path="/cart" element={ <Cart /> } />
        <Route path="/login" element={ <Login /> } />
        <Route path="/register" element={ <Register /> } />
        <Route path="/dashboard" element={ <Dashboard />} />
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
