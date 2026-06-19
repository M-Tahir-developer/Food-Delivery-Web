import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

const AddFood = () => {
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    restaurantId: "",
  });

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        const res = await api.get("/restaurant/get");
        setRestaurants(res.data || []);
      } catch (err) {
        console.error("Failed to load restaurant list:", err);
      }
    };
    loadRestaurants();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.price || !form.stock || !form.restaurantId || !image) {
      setError("Please fill in all details and upload an appetizing dish photo.");
      return;
    }

    try {
      setSubmitting(true);
      const data = new FormData();
      data.append("name", form.name);
      data.append("price", form.price);
      data.append("stock", form.stock);
      data.append("restaurantId", form.restaurantId);
      data.append("image", image);

      await api.post("/food/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/admin/foods");
    } catch (err) {
      console.error("Form transmission error:", err);
      setError(err.response?.data?.message || "Failed to catalog food entry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* HEADER BARS BACK ROUTE ACTIONS */}
      <div className="flex items-center gap-4">
        <Link 
          to="/admin/foods" 
          className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-xs hover:shadow-sm transition-all"
        >
          ←
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
            Add New Item 🍲
          </h1>
          <p className="text-gray-400 text-sm mt-0.5">Introduce culinary options into active restaurant branches.</p>
        </div>
      </div>

      {/* COMPACT ENTRY PANEL FORM FRAME */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">
        
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 text-sm py-3 px-4 rounded-xl flex items-center gap-2 mb-6 font-medium">
            <span>⚠️</span> <span>{error}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-6">
          
          {/* Row 1: Food Title */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
              Food Item Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Gourmet Beef Burger"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
              required
            />
          </div>

          {/* Row 2: Price Metrics and Stock Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
                Retail Price (Rs) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                placeholder="450"
                min="0"
                value={form.price}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
                Stock Inventory Count <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="stock"
                placeholder="50"
                min="0"
                value={form.stock}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>
          </div>

          {/* Row 3: Target Restaurant Branch Dropdown Selector */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
              Assign to Restaurant Branch <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                name="restaurantId"
                value={form.restaurantId}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800 appearance-none cursor-pointer"
                required
              >
                <option value="">Choose Location Channel...</option>
                {restaurants.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.name} ({r.category || "General"})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                ▼
              </div>
            </div>
          </div>

          {/* Row 4: Culinary Graphic Attachment Zone */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
              Food Display Image Banner <span className="text-rose-500">*</span>
            </label>
            
            <div className="relative border-2 border-dashed border-gray-200 hover:border-orange-400 rounded-2xl transition-colors bg-gray-50/30 overflow-hidden group min-h-[180px] flex flex-col items-center justify-center p-6 text-center">
              {imagePreview ? (
                <div className="absolute inset-0 w-full h-full">
                  <img src={imagePreview} alt="Dish layout preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-xs font-bold bg-white/20 px-4 py-2 rounded-xl border border-white/20 backdrop-blur-md">Switch Media Resource</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="text-3xl block">🍔</span>
                  <p className="text-sm font-bold text-gray-600">Click to upload product image</p>
                  <p className="text-xs text-gray-400 font-medium">High resolution transparent transparent grids preferred</p>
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

          {/* SUBMIT BUTTON TRIGGER */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-50">
            <Link 
              to="/admin/foods" 
              className="px-5 py-3 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-sm font-bold transition-all"
            >
              Cancel
            </Link>
            
            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold px-6 py-3 rounded-xl shadow-md shadow-orange-500/10 transition-all active:scale-[0.98] text-sm cursor-pointer"
            >
              {submitting ? "Publishing Item..." : "Publish Food Item to Menu"}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default AddFood;