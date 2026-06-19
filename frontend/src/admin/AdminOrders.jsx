import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/order/all");
      // Reverse orders list array to push newest active requests to the top feed
      setOrders(res.data ? [...res.data].reverse() : []);
    } catch (err) {
      console.error("Failed to fetch full order stream data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await api.put("/order/status", { orderId, status });
      // Inline state modification for instant, smooth visual updates before reloading
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order._id === orderId ? { ...order, status } : order
        )
      );
    } catch (err) {
      console.error("Failed to commit status change update:", err);
      alert("Error rewriting order routing status.");
    }
  };

  // Status Badge Styling Helper
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-amber-50 text-amber-600 border-amber-100";
      case "confirmed":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "preparing":
        return "bg-purple-50 text-purple-600 border-purple-100 animate-pulse";
      case "on the way":
        return "bg-indigo-50 text-indigo-600 border-indigo-100";
      case "delivered":
        return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "cancelled":
        return "bg-rose-50 text-rose-600 border-rose-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  // Quick Analytics Calculator
  const pendingCount = orders.filter(o => o.status?.toLowerCase() === "pending").length;
  const transitCount = orders.filter(o => o.status?.toLowerCase() === "on the way" || o.status?.toLowerCase() === "preparing").length;

  return (
    <div className="space-y-6">
      
      {/* HEADER META SUMMARY LABELS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <span>Live Dispatch Board</span> 📦
          </h1>
          <p className="text-gray-400 text-sm mt-0.5">Track commercial kitchen updates and adjust dispatch routes in real-time.</p>
        </div>
        
        <button 
          onClick={loadOrders}
          className="self-start md:self-auto inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold px-4 py-2.5 rounded-xl border border-gray-200 shadow-xs transition-colors cursor-pointer"
        >
          🔄 Refresh Stream
        </button>
      </div>

      {/* ADMIN METRICS DASHBOARD RIBBON */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total Inbound Queue</span>
            <h3 className="text-2xl font-black text-gray-900 mt-0.5">{orders.length} Orders</h3>
          </div>
          <span className="text-xl p-2 bg-gray-50 rounded-lg">📋</span>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Unassigned Pending</span>
            <h3 className="text-2xl font-black text-amber-600 mt-0.5">{pendingCount} Waiting</h3>
          </div>
          <span className="text-xl p-2 bg-amber-50 rounded-lg">⏳</span>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Active In Kitchen/Transit</span>
            <h3 className="text-2xl font-black text-indigo-600 mt-0.5">{transitCount} Processing</h3>
          </div>
          <span className="text-xl p-2 bg-indigo-50 rounded-lg">🔥</span>
        </div>
      </div>

      {/* MAIN SYSTEM QUEUE STREAM FEED */}
      {loading && orders.length === 0 ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-44 bg-white rounded-2xl border border-gray-100 animate-pulse"></div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center text-gray-400 font-medium text-sm shadow-sm max-w-md mx-auto">
          📭 No orders have been logged onto the database hub yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div 
              key={order._id} 
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              
              {/* BLOCK 1: CORE METADATA SCHEMAS */}
              <div className="space-y-2.5 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-black text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg border border-gray-200">
                    ID: #{order._id?.toUpperCase()}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${getStatusColor(order.status)}`}>
                    {order.status || "Unknown"}
                  </span>
                </div>

                {/* ITEMIZATION NESTED RECEIPT CARDS */}
                <div className="bg-gray-50/70 border border-gray-100 rounded-xl p-3.5 space-y-1.5 max-w-xl">
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-xs font-medium text-gray-700">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                          <span className="font-bold text-gray-900">{item.foodId?.name || "Dish Metadata Purged"}</span>
                        </div>
                        <span className="text-gray-400 font-mono">Qty: {item.quantity}</span>
                      </div>
                    )
                  )) : (
                    <p className="text-xs italic text-gray-400">Empty product manifest package.</p>
                  )}
                </div>
              </div>

              {/* BLOCK 2: DISPATCH CONTROLLER PIPELINE SELECTORS */}
              <div className="flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-end gap-4 pt-4 lg:pt-0 border-t lg:border-0 border-gray-100">
                <div className="lg:text-right">
                  <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold">Total Collection</span>
                  <span className="text-xl font-black text-gray-900">Rs {order.totalAmount}</span>
                </div>

                <div className="relative">
                  <select
                    value={order.status || "pending"}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="bg-white border border-gray-200 text-gray-800 font-bold text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all cursor-pointer appearance-none min-w-[140px]"
                  >
                    <option value="pending">⏳ Pending</option>
                    <option value="confirmed">✅ Confirmed</option>
                    <option value="preparing">🍳 Preparing</option>
                    <option value="on the way">🚴 On The Way</option>
                    <option value="delivered">📦 Delivered</option>
                    <option value="cancelled">❌ Cancelled</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 text-[10px]">
                    ▼
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}