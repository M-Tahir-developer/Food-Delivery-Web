import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function PlaceOrder() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const [cart, setCart] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderPlacing, setOrderPlacing] = useState(false);

  // ================= LOAD DATA =================
  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);

        const [cartRes, addrRes] = await Promise.all([
          api.get(`/cart/${userId}`),
          api.get(`/address/${userId}`),
        ]);

        setCart(cartRes.data);
        setAddresses(addrRes.data);

        if (addrRes.data.length > 0) {
          setSelectedAddress(addrRes.data[0]); // default select first address
        }
      } catch (err) {
        console.log("Load error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userId]);

  // ================= PLACE ORDER =================
  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Please select or add a delivery address first.");
      return;
    }

    try {
      setOrderPlacing(true);
      await api.post("/order/place", {
        userId,
        addressId: selectedAddress._id,
        paymentMethod: "COD",
      });

      // Redirect straight away to order status tracking history screen
      navigate(`/orders`);
    } catch (err) {
      console.log("Order error:", err.response?.data || err.message);
      alert("Failed to confirm order. Please try again.");
    } finally {
      setOrderPlacing(false);
    }
  };

  // ================= LOADING SKELETON STATE =================
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6 my-12 space-y-4">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 h-48 bg-gray-200 rounded-2xl animate-pulse"></div>
          <div className="h-48 bg-gray-200 rounded-2xl animate-pulse"></div>
        </div>
      </div>
    );
  }

  // ================= EMPTY BASKET FALLBACK =================
  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 text-center bg-white rounded-3xl shadow-sm border border-gray-100">
        <div className="text-5xl mb-4">🛒</div>
        <h3 className="text-xl font-bold text-gray-800">Your basket is empty</h3>
        <p className="text-gray-400 text-sm mt-2 mb-6">Can't place an order with an empty tray.</p>
        <Link to="/" className="inline-block w-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold py-3 rounded-xl shadow-md text-sm">
          Go back to Menu
        </Link>
      </div>
    );
  }

  // ================= TOTAL CALCULATION =================
  const total = cart.items.reduce((sum, item) => {
    return sum + (item.foodId?.price || 0) * item.quantity;
  }, 0);

  const deliveryFee = total > 0 ? 50 : 0;
  const platformFee = total > 0 ? 15 : 0;
  const grandTotal = total + deliveryFee + platformFee;

  // ================= UI MAIN =================
  return (
    <div className="bg-[#f8f9fa] min-h-[calc(100vh-76px)] py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* PROGRESS STEP BAR METRIC */}
        <div className="flex items-center justify-center gap-4 mb-8 text-xs font-bold uppercase tracking-wider text-gray-400">
          <span className="text-gray-500">1. Delivery</span>
          <span className="h-px w-12 bg-gray-300"></span>
          <span className="text-orange-500 bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">2. Payment</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight mb-8">
          Review & Place Order
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT SIDE CONTENT BLOCK */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* ADDRESS SELECTION LIST BOX */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <span>Select Delivery Address</span> 📍
                </h2>
                <Link to="/checkout-address" className="text-xs font-bold text-orange-500 hover:underline">
                  + Add New Address
                </Link>
              </div>

              {addresses.length === 0 ? (
                <div className="text-center py-6 border border-dashed rounded-xl">
                  <p className="text-sm text-gray-400 font-medium mb-3">No addresses found on profile</p>
                  <Link to="/checkout-address" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold transition-all">
                    Create New Location Card
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((addr) => {
                    const isSelected = selectedAddress?._id === addr._id;
                    return (
                      <div
                        key={addr._id}
                        onClick={() => setSelectedAddress(addr)}
                        className={`group relative p-4 rounded-xl border cursor-pointer flex items-start gap-3 transition-all ${
                          isSelected
                            ? "border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500"
                            : "border-gray-100 bg-gray-50/50 hover:bg-gray-50 hover:border-gray-200"
                        }`}
                      >
                        {/* Custom Round Check Selector Radio Element */}
                        <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                          isSelected ? "border-emerald-500 bg-emerald-500 text-white" : "border-gray-300 bg-white"
                        }`}>
                          {isSelected && <span className="text-[9px]">✓</span>}
                        </div>

                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-sm md:text-base mb-0.5">{addr.fullName}</p>
                          <p className="text-gray-500 text-xs md:text-sm font-medium leading-relaxed">
                            {addr.addressLine}, {addr.city}, {addr.state} — <span className="font-bold text-gray-700">{addr.pincode}</span>
                          </p>
                          <p className="text-gray-400 text-xs mt-2 flex items-center gap-1 font-semibold">
                            <span>📞</span> {addr.phone}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* PAYMENT MODE CONTAINER STICKER */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>Payment Method</span> 💵
              </h2>
              
              <div className="p-4 rounded-xl border border-orange-200 bg-orange-50/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💵</span>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Cash On Delivery (COD)</p>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">Pay with cash right at your dynamic doorstep.</p>
                  </div>
                </div>
                <span className="bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                  Active
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE SUMMARY INVOICE PANEL STICKER */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-6 sticky top-24">
            <div>
              <h3 className="text-lg font-bold text-gray-900 border-b pb-3 mb-3">
                Items Summary
              </h3>
              
              {/* Dynamic scroll wrapper layout stack for cart arrays */}
              <div className="max-h-48 overflow-y-auto divide-y divide-gray-50 pr-1">
                {cart.items.map((item) => (
                  <div key={item._id} className="flex justify-between items-center py-2.5 text-sm">
                    <div className="max-w-[70%]">
                      <span className="font-bold text-gray-800 block truncate">{item.foodId?.name}</span>
                      <span className="text-xs text-gray-400 font-medium">Qty: {item.quantity}</span>
                    </div>
                    <span className="font-bold text-gray-700 text-xs md:text-sm">
                      Rs {item.quantity * (item.foodId?.price || 0)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* INVOICE FARE CALCULATORS */}
            <div className="space-y-2.5 text-xs md:text-sm font-medium text-gray-500 border-t pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-gray-800 font-bold">Rs {total}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Partner Fee</span>
                <span className="text-gray-800 font-bold">Rs {deliveryFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Handling Fee</span>
                <span className="text-gray-800 font-bold">Rs {platformFee}</span>
              </div>
              
              <hr className="border-gray-100 my-2" />
              
              <div className="flex justify-between items-center text-gray-900 pt-1">
                <div>
                  <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Grand Total</span>
                  <span className="text-2xl font-black text-gray-900 tracking-tight">Rs {grandTotal}</span>
                </div>
              </div>
            </div>

            {/* FINAL ORDER TRIGGER ACTION ACTION TRIGGER */}
            <button
              onClick={placeOrder}
              disabled={orderPlacing || addresses.length === 0}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-4 rounded-2xl shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all active:scale-[0.99] flex items-center justify-center gap-2 text-base cursor-pointer"
            >
              {orderPlacing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  <span>Processing Food Request...</span>
                </>
              ) : (
                <>
                  <span>Place Order (COD)</span>
                  <span className="text-lg">🎉</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}