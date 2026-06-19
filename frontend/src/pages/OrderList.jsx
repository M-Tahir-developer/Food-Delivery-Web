import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function OrderList() {
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/order/user/${userId}`);
        // Reverse array to show newest orders first
        setOrders(res.data ? [...res.data].reverse() : []);
      } catch (err) {
        console.error("Error loading past orders:", err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) loadOrders();
  }, [userId]);

  // Dynamic Status Badge Stylizer Utility
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "placed":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "preparing":
        return "bg-amber-50 text-amber-600 border-amber-100 animate-pulse";
      case "out for delivery":
        return "bg-indigo-50 text-indigo-600 border-indigo-100";
      case "delivered":
        return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "cancelled":
        return "bg-rose-50 text-rose-600 border-rose-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  // Auth Protected Guard View
  if (!userId) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 text-center bg-white rounded-3xl shadow-sm border border-gray-100">
        <div className="text-5xl mb-4">🔐</div>
        <h2 className="text-2xl font-black text-gray-900">Access Denied</h2>
        <p className="text-gray-400 text-sm mt-2 mb-6">Please log in to review your order details and delivery metrics.</p>
        <Link to="/login" className="inline-block w-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold py-3 rounded-xl shadow-md">
          Log In
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f9fa] min-h-[calc(100vh-76px)] py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <span>My Orders</span> 📜
          </h1>
          <p className="text-gray-400 text-sm mt-1">Track updates and review receipts for your past dishes.</p>
        </div>

        {loading ? (
          /* SKELETON LOADING BLOCKS */
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-32 bg-white rounded-2xl border border-gray-100 animate-pulse"></div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          /* EMPTY ORDERS FEED FALLBACK */
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-gray-100 shadow-sm">
            <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
              🍽️
            </div>
            <h3 className="text-lg font-bold text-gray-800">No orders found</h3>
            <p className="text-gray-400 text-xs mt-2 mb-6">Looks like you haven't booked a standard food meal yet.</p>
            <Link to="/" className="inline-block bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-sm">
              Order Food Now
            </Link>
          </div>
        ) : (
          /* ORDERS ITERATION BOX FEED */
          <div className="space-y-4">
            {orders.map((order) => (
              <div 
                key={order._id} 
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between md:items-start gap-4"
              >
                
                {/* Main Order Details Block */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      ID: #{order._id?.slice(-8).toUpperCase()}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${getStatusStyle(order.status)}`}>
                      {order.status || "Processing"}
                    </span>
                  </div>

                  {/* Dynamic item rows nested container */}
                  <div className="divide-y divide-gray-50 bg-gray-50/50 rounded-xl px-4 py-2 border border-gray-100/40">
                    {order.items?.map((item, i) => (
                      <div key={i} className="py-2 flex items-center justify-between text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                          <span className="font-semibold text-gray-800">{item.foodId?.name || "Deleted Dish Item"}</span>
                        </div>
                        <span className="text-xs text-gray-400 font-bold">
                          Qty: {item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Order Timestamp Metadata placeholder if provided by mongo DB */}
                  {order.createdAt && (
                    <p className="text-[11px] text-gray-400 font-medium pl-1">
                      Ordered on: {new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                    </p>
                  )}
                </div>

                {/* Vertical Invoice Payment Card Right Side */}
                <div className="md:text-right flex md:flex-col justify-between items-center md:items-end border-t md:border-0 pt-3 md:pt-0 border-gray-50">
                  <div>
                    <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider md:mb-0.5">Amount Paid</span>
                    <span className="text-xl font-black text-gray-900 tracking-tight">Rs {order.totalAmount}</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 mt-2">
                    COD Verified
                  </span>
                </div>

              </div>
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
}