import { useEffect, useState } from "react";
import api from "../api/axios";

const AdminRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [formData, setFormData] = useState({ name: "", category: "" });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET restaurants
  const loadRestaurants = async () => {
    try {
      const res = await api.get("/restaurant/get");
      setRestaurants(res.data || []);
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  // TEXT INPUTS HANDLER
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // IMAGE FILE INPUT WITH LIVE PREVIEW READER
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // ADD RESTAURANT (FORMDATA)
  const addRestaurant = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.category || !image) {
      setError("Please complete all fields and assign a profile image banner.");
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("image", image);

      await api.post("/restaurant/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFormData({ name: "", category: "" });
      setImage(null);
      setImagePreview(null);
      loadRestaurants();
    } catch (error) {
      console.error(error);
      setError("Failed to initialize restaurant node channel.");
    } finally {
      setLoading(false);
    }
  };

  // DELETE RESTAURANT
  const deleteRestaurant = async (id) => {
    if (!window.confirm("Are you sure you want to completely delete this restaurant record? This wipes all nested sub-menus.")) return;
    
    try {
      await api.delete(`/restaurant/delete/${id}`);
      loadRestaurants();
    } catch (error) {
      console.error(error);
      alert("Error deleting targeted merchant node.");
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
          Manage Restaurants
        </h1>
        <p className="text-gray-400 text-sm mt-0.5">Register culinary centers and manage global commercial channels.</p>
      </div>

      {/* TWO COLUMN GRID DISPATCH */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        
        {/* LEFT COLUMN: CREATION MANAGEMENT STICKER ENGINE */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>New Restaurant Node</span> ✨
          </h2>

          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 text-xs py-2.5 px-3 rounded-xl mb-4 font-medium flex items-center gap-1.5">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={addRestaurant} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 pl-1">
                Restaurant Title
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Spice Kitchen"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 pl-1">
                Cuisine / Food Category
              </label>
              <input
                type="text"
                name="category"
                placeholder="e.g. Italian, Fast Food, Desi"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
              />
            </div>

            {/* UPGRADED DRAG-DROP PREVIEW FILE ZONE BOX */}
            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 pl-1">
                Cover Banner Graphic
              </label>
              
              <div className="relative border-2 border-dashed border-gray-200 hover:border-orange-400 rounded-xl transition-colors bg-gray-50/30 overflow-hidden group min-h-[140px] flex flex-col items-center justify-center p-4 text-center">
                {imagePreview ? (
                  <div className="absolute inset-0 w-full h-full">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs font-bold bg-white/20 px-3 py-1.5 rounded-lg border border-white/20 backdrop-blur-md">Change Photo Image</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <span className="text-2xl block">🖼️</span>
                    <p className="text-xs font-bold text-gray-600">Click to upload catalog image</p>
                    <p className="text-[10px] text-gray-400 font-medium">PNG, JPG, JPEG up to 5MB</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="absolute inset-0 opacity-0 cursor-pointer h-full w-full"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-3 rounded-xl shadow-md shadow-orange-500/10 transition-all active:scale-[0.99] flex items-center justify-center gap-1.5 text-sm cursor-pointer"
            >
              {loading ? "Registering Channel..." : "Deploy Restaurant Channel"}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: ACTIVE CHANNELS CARD DISPATCH PLATFORM CONTAINER */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
              Active Registered Branches ({restaurants.length})
            </h3>
          </div>

          {restaurants.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400 font-medium text-sm shadow-sm">
              No restaurant channels logged on server grid matrix. Use dashboard module tools to create database items.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {restaurants.map((restaurant) => (
                <div
                  key={restaurant._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
                >
                  <div className="h-44 w-full bg-gray-100 relative overflow-hidden flex-shrink-0">
                    <img
                      src={`http://localhost:5000/uploads/${restaurant.image}`}
                      alt={restaurant.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-gray-100 font-black text-[10px] uppercase text-orange-600 px-2.5 py-1 rounded-lg tracking-wider shadow-xs">
                      {restaurant.category || "General Cuisine"}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h4 className="font-extrabold text-gray-900 text-lg tracking-tight truncate">
                        {restaurant.name}
                      </h4>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">ID: #{restaurant._id?.slice(-8).toUpperCase()}</p>
                    </div>

                    <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-md">
                        ● Node Live
                      </span>
                      
                      <button
                        onClick={() => deleteRestaurant(restaurant._id)}
                        className="text-xs font-bold text-gray-400 hover:text-rose-600 border border-transparent hover:border-rose-100 hover:bg-rose-50 px-3 py-1.5 rounded-xl transition-all"
                      >
                        Delete Node
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminRestaurants;