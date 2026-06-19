import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const AdminFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFoods = async () => {
    try {
      setLoading(true);
      const res = await api.get("/food");
      setFoods(res.data || []);
    } catch (err) {
      console.error("Error loading inventory data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const deleteFood = async (id) => {
    if (!window.confirm("Are you sure you want to remove this dish from your restaurant catalog?")) return;
    try {
      await api.delete(`/food/delete/${id}`);
      loadFoods();
    } catch (err) {
      console.error("Delete call failed:", err);
      alert("Failed to purge menu product entry.");
    }
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER SECTION STICKER CONTROL BAR */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <span>Menu Catalog</span> 🍔
          </h1>
          <p className="text-gray-400 text-sm mt-0.5">Monitor prices, track ingredient stocks, and adjust available variants.</p>
        </div>

        <Link
          to="/admin/foods/add"
          className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md shadow-orange-500/10 transition-all active:scale-[0.98] cursor-pointer"
        >
          <span>+ Add New Food Item</span>
        </Link>
      </div>

      {/* INVENTORY DATATABLE CARD CANVAS */}
      {loading ? (
        <div className="space-y-3">
          <div className="h-12 bg-white rounded-xl border border-gray-100 animate-pulse"></div>
          <div className="h-32 bg-white rounded-2xl border border-gray-100 animate-pulse"></div>
        </div>
      ) : foods.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400 font-medium text-sm shadow-sm">
          No food products found in your database records. Click "+ Add New Food Item" to deploy menu choices.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Item Detail</th>
                  <th className="px-6 py-4">Restaurant Location</th>
                  <th className="px-6 py-4">Price Unit</th>
                  <th className="px-6 py-4">Inventory Stock</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
                {foods.map((food) => {
                  const isOutOfStock = !food.stock || food.stock <= 0;
                  
                  return (
                    <tr key={food._id} className="hover:bg-gray-50/40 transition-colors">
                      
                      {/* CULINARY ENTRY METADATA */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={`http://localhost:5000/uploads/${food.image}`}
                            alt={food.name}
                            className="h-12 w-12 object-cover rounded-xl bg-gray-50 flex-shrink-0 border border-gray-100"
                          />
                          <div>
                            <span className="font-extrabold text-gray-900 block text-base leading-tight">
                              {food.name}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400 block mt-0.5">
                              ID: #{food._id?.slice(-6).toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* PARENT RESTAURANT FIELD LINKED NODE */}
                      <td className="px-6 py-4 text-gray-500 font-semibold">
                        {food.restaurantId?.name || (
                          <span className="text-gray-300 italic text-xs">Unassigned Hub</span>
                        )}
                      </td>

                      {/* PRICE BLOCK */}
                      <td className="px-6 py-4 font-black text-gray-900">
                        Rs {food.price}
                      </td>

                      {/* INVENTORY STOCK METRIC BADGE COUNTER */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${isOutOfStock ? "bg-rose-500 animate-ping" : "bg-emerald-500"}`}></span>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${
                            isOutOfStock 
                              ? "text-rose-600 bg-rose-50 border-rose-100" 
                              : "text-gray-700 bg-gray-50 border-gray-200/60"
                          }`}>
                            {isOutOfStock ? "Out of stock" : `${food.stock} left`}
                          </span>
                        </div>
                      </td>

                      {/* OPERATIONS BUTTONS GROUP TRASH/UPDATE */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          
                          <Link
                            to={`/admin/foods/edit/${food._id}`}
                            className="text-xs font-bold text-gray-500 hover:text-orange-500 hover:bg-orange-50 border border-transparent hover:border-orange-100 px-3 py-1.5 rounded-xl transition-all"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => deleteFood(food._id)}
                            className="text-xs font-bold text-gray-400 hover:text-rose-600 border border-transparent hover:border-rose-100 hover:bg-rose-50 px-3 py-1.5 rounded-xl transition-all"
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminFoods;