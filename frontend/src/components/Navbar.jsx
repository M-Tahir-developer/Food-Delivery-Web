import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // ✅ Consolidated function to dynamically synchronize localStorage updates
  const syncAuthUser = () => {
    const userData = localStorage.getItem("user");
    setUser(userData ? JSON.parse(userData) : null);
  };

  const loadCart = async () => {
    const userData = localStorage.getItem("user");
    const parsedUser = userData ? JSON.parse(userData) : null;
    
    if (!parsedUser?.id) {
      setCartCount(0);
      return;
    }
    try {
      const res = await api.get(`/cart/${parsedUser.id}`);
      const total = res.data?.items?.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total || 0);
    } catch (err) {
      console.log("Navbar cart error:", err);
    }
  };

  // ✅ Track user logging metrics dynamically
  useEffect(() => {
    syncAuthUser();
    loadCart();

    window.addEventListener("authChanged", syncAuthUser);
    window.addEventListener("authChanged", loadCart);
    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("authChanged", syncAuthUser);
      window.removeEventListener("authChanged", loadCart);
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setCartCount(0);
    setIsOpen(false);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-orange-500 to-rose-600 bg-clip-text text-transparent flex items-center gap-1 hover:scale-105 transition-transform">
          <span>🍔</span> FoodApp
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>

          <Link to="/cart" className="relative group flex items-center gap-1 hover:text-orange-500 transition-colors">
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-4 bg-gradient-to-r from-rose-500 to-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>

          {user?.role === "admin" && (
            <Link to="/admin" className="hover:text-orange-500 transition-colors bg-orange-50 px-3 py-1 rounded-full text-sm font-semibold text-orange-600">
              Admin Panel
            </Link>
          )}

          {!user ? (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-600 hover:text-orange-500 transition-colors">Login</Link>
              <Link to="/signup" className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2 rounded-xl font-semibold shadow-md transition-all hover:-translate-y-0.5">
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-lg font-semibold">
                Hi, {user.name || "User"}
              </span>
              <button
                onClick={logout}
                className="bg-gray-100 hover:bg-rose-50 text-gray-700 hover:text-rose-600 px-4 py-2 rounded-xl text-sm font-semibold border border-transparent hover:border-rose-200 transition-all cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-orange-500 p-2 rounded-lg hover:bg-gray-50">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white/95 border-b border-gray-100 px-4 pt-2 pb-4 space-y-3 animate-fadeIn">
          <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 hover:bg-orange-50">Home</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 hover:bg-orange-50 flex justify-between items-center">
            <span>Cart</span>
            {cartCount > 0 && <span className="bg-gradient-to-r from-rose-500 to-orange-500 text-white text-xs px-2.5 py-0.5 rounded-full font-bold">{cartCount} Items</span>}
          </Link>
          
          {user?.role === "admin" && (
            <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-xl text-base font-medium text-orange-600 bg-orange-50">Admin Panel</Link>
          )}
          
          <hr className="border-gray-100" />
          
          {!user ? (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link to="/login" onClick={() => setIsOpen(false)} className="text-center px-3 py-2 rounded-xl text-base font-medium text-gray-700 border border-gray-200">Login</Link>
              <Link to="/signup" onClick={() => setIsOpen(false)} className="text-center px-3 py-2 rounded-xl text-base font-medium text-white bg-gradient-to-r from-orange-500 to-rose-500">Sign Up</Link>
            </div>
          ) : (
            <button onClick={logout} className="w-full text-center bg-rose-500 text-white px-3 py-2 rounded-xl font-medium shadow-md cursor-pointer">
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;