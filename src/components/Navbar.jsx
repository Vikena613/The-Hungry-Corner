import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../assets/images/logo.png";
import { useLocalStorage } from '@uidotdev/usehooks';

function Navbar() { 
  const [user, setUser] = useLocalStorage("user", null)
  const [cart, setCart] = useLocalStorage("cart", [])
  const navigate = useNavigate()
  
  const handleLogout = () => {
    setUser(null)
    navigate('/')
  };

  return (
    <header className="bg-white shadow-md">
      {/* Top Header */}
      <div className="bg-[#072020] text-white text-center py-2 text-sm font-semibold">
        Fresh meals delivered straight to you!</div>

      {/* Main Navbar */}
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/">
        <img src={logo} alt="Logo" className="w-40 h-10" />
        </Link>

        {/* Navigation Links */}
        <nav>
          <ul className="flex gap-6 items-center text-gray-700 font-medium">
            <li><Link to="/" className="hover:text-[#0c5f5f] transition-colors">Home</Link></li>
            <li><Link to="/foods" className="hover:text-[#0c5f5f] transition-colors">Foods</Link></li>
            <li><Link to="/cart" className="hover:text-[#0c5f5f] transition-colors">Cart({cart?.filter(item => Object.keys(item).length > 0).length})</Link></li>
            {
              user !=null? <>
                  <li><Link to="/dashboard" className="hover:text-[#0c5f5f] transition-colors">Dashboard</Link></li>
                  <li><button onClick={handleLogout} className="hover:text-[#0c5f5f] transition-colors">Logout</button></li>
              </> : <>
                  <li><Link to="/login" className="hover:text-[#0c5f5f] transition-colors">Login</Link></li>
                  <li><Link to="/register" className="hover:text-[#0c5f5f] transition-colors">Register</Link></li>
              </>
            }
            
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
