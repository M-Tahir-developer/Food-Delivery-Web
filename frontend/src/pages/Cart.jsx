import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  // Load cart
  const loadCart = async () => {
    if (!userId) return;

    try {
      const res = await api.get(`/cart/${userId}`);
      setCart(res.data);
    } catch (err) {
      console.log("Cart load error:", err);
    }
  };

  useEffect(() => {
    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, [userId]);

  // Increase qty
  const increaseQty = async (foodId) => {
    try {
      await api.post("/cart/increase", { userId, foodId });
      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log("Increase qty error:", err);
    }
  };

  // Decrease qty
  const decreaseQty = async (foodId) => {
    try {
      await api.post("/cart/decrease", { userId, foodId });
      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log("Decrease qty error:", err);
    }
  };

  // Remove item
  const removeItem = async (foodId) => {
    try {
      await api.post("/cart/remove", { userId, foodId });
      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log("Remove item error:", err);
    }
  };

  // AUTH PROTECTED STATE SKELETON
  if (!userId) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 text-center bg-white rounded-3xl shadow-xl border border-gray-100">
        <div className="text-5xl mb-4">🛒</div>
        <h2 className="text-2xl font-black text-gray-900">Please Log In</h2>
        <p className="text-gray-400 text-sm mt-2 mb-6">You need to be logged in to view your food basket items.</p>
        <Link to="/login" className="inline-block w-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold py-3 rounded-xl shadow-md hover:opacity-90 transition-opacity">
          Go to Login
        </Link>
      </div>
    );
  }

  const total =
    cart?.items?.reduce(
      (sum, item) => sum + (item.foodId?.price || 0) * item.quantity,
      0
    ) || 0;

  // Delivery and service tax fees calculation (Zomato/Foodpanda Style)
  const deliveryFee = total > 0 ? 50 : 0;
  const platformFee = total > 0 ? 15 : 0;
  const grandTotal = total + deliveryFee + platformFee;

  return (
    <div className="bg-[#f8f9fa] min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2 mb-8">
          <span>Basket Summary</span> 🛒
        </h1>

        {!cart || cart.items.length === 0 ? (
          /* EMPTY STATE CONTAINER */
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center max-w-lg mx-auto">
            <div className="w-20 h-20 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🥡
            </div>
            <h3 className="text-xl font-bold text-gray-800">Your basket is empty</h3>
            <p className="text-gray-400 text-sm mt-2 mb-6">Good food is always cooking! Go ahead, order some yummy items from the menu.</p>
            <Link to="/" className="inline-block bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-orange-500/20 transition-all">
              Browse Restaurants
            </Link>
          </div>
        ) : (
          /* ACTIVE TWO COLUMN CONTAINER */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* LEFT COLUMN: BASKET ITEMS LIST */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:shadow-md transition-shadow"
                >
                  {/* Food Metadata Detail */}
                  <div className="flex items-center gap-4">
                    <img 
                      src={`http://localhost:5000/uploads/${item.foodId?.image}`} 
                      alt={item.foodId?.name} 
                      className="w-16 h-16 object-cover rounded-xl bg-gray-100 flex-shrink-0"
                    />
                    <div>
                      <h2 className="font-bold text-gray-900 text-base md:text-lg">
                        {item.foodId?.name}
                      </h2>
                      <p className="text-orange-500 font-extrabold text-sm mt-0.5">
                        Rs {item.foodId?.price}
                      </p>
                    </div>
                  </div>

                  {/* Operational Controls Block */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 pt-3 sm:pt-0">
                    
                    {/* Rounded Plus/Minus Counter UI */}
                    <div className="flex items-center bg-gray-100/80 p-1 rounded-xl border border-gray-200/30">
                      <button
                        onClick={() => decreaseQty(item.foodId?._id)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:text-rose-500 font-bold active:scale-90 transition-all"
                      >
                        —
                      </button>
                      <span className="w-10 text-center font-bold text-gray-800 text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQty(item.foodId?._id)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:text-orange-500 font-bold active:scale-90 transition-all"
                      >
                        +
                      </button>
                    </div>

                    {/* Quick Delete Trash Action */}
                    <button
                      onClick={() => removeItem(item.foodId?._id)}
                      className="text-xs font-bold text-gray-400 hover:text-rose-500 border border-transparent hover:border-rose-100 hover:bg-rose-50 px-3 py-2 rounded-xl transition-all"
                    >
                      Remove
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* RIGHT COLUMN: PREMIUM INVOICE CARD CONTAINER */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-3 mb-4">
                Bill Details
              </h3>
              
              <div className="space-y-3 text-sm font-medium text-gray-500">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span className="text-gray-800 font-bold">Rs {total}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Partner Fee</span>
                  <span className="text-gray-800 font-bold">Rs {deliveryFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee</span>
                  <span className="text-gray-800 font-bold">Rs {platformFee}</span>
                </div>
                
                <hr className="border-gray-100 my-2" />
                
                <div className="flex justify-between items-end text-gray-900 pt-1">
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider">To Pay</span>
                    <span className="text-2xl font-black text-gray-900">Rs {grandTotal}</span>
                  </div>
                  <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 mb-1">
                    Inclusive of taxes
                  </span>
                </div>
              </div>

              {/* ACTION CALL TO CHECKOUT BUTTON */}
              <button
                onClick={() => navigate("/checkout-address")}
                className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-bold py-4 rounded-2xl shadow-md shadow-orange-500/10 hover:shadow-orange-500/30 transition-all active:scale-[0.99] flex items-center justify-center gap-2 text-base mt-6"
              >
                <span>Proceed to Checkout</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;