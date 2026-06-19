import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../api/axios";

const EditFood = () => {
  const { id } = useParams();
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
  const [serverImage, setServerImage] = useState(""); // Holds original filename
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  // ================= LOAD BASE CHANNELS & PRODUCT RECORD =================
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");
        
        const [restaurantsRes, foodRes] = await Promise.all([
          api.get("/restaurant/get"),
          api.get(`/food/${id}`)
        ]);

        setRestaurants(restaurantsRes.data || []);
        
        const food = foodRes.data;
        if (food) {
          setForm({
            name: food.name,
            price: food.price,
            stock: food.stock || 0,
            restaurantId: food.restaurantId?._id || food.restaurantId,
          });
          setServerImage(food.image);
        }
      } catch (err) {
        console.error("Data fallback sync initialization error:", err);
        setError("Failed to fetch product data from the database system.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  // ================= INPUT STATE CHANGELOG =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= FILE ATTACHMENT READ HANDLER =================
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // ================= COMMENCE UPDATE MUTATION =================
  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.price || form.stock === "" || !form.restaurantId) {
      setError("Please verify that all fields contain valid parameters.");
      return;
    }

    try {
      setUpdating(true);
      const data = new FormData();
      data.append("name", form.name);
      data.append("price", form.price);
      data.append("stock", form.stock);
      data.append("restaurantId", form.restaurantId);

      if (image) {
        data.append("image", image);
      }

      await api.put(`/food/update/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/admin/foods");
    } catch (err) {
      console.error("Mutation failed:", err);
      setError("Failed to rewrite product specifications on database node.");
    } finally {
      setUpdating(false);
    }
  };

  // ================= LOADING BLOCK SKELETON LAYER =================
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-4 my-12 animate-pulse">
        <div className="h-6 w-1/4 bg-gray-200 rounded-lg"></div>
        <div className="h-96 bg-white border border-gray-100 rounded-2xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* ACTION TOP HEADER STICKER BAR */}
      <div className="flex items-center gap-4">
        <Link 
          to="/admin/foods" 
          className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-xs hover:shadow-sm transition-all font-bold"
        >
          ←
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
            Modify Food Entry 🛠️
          </h1>
          <p className="text-gray-400 text-sm mt-0.5">Edit catalog presentation layers, stocks, and menu values.</p>
        </div>
      </div>

      {/* CORE WORKSPACE CARD CANVAS CONTAINER */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">
        
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 text-sm py-3 px-4 rounded-xl flex items-center gap-2 mb-6 font-semibold">
            <span>⚠️</span> <span>{error}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-6">
          
          {/* Row 1: Food Title */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
              Food Item Title
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Pepperoni Feast Pizza"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800 font-medium"
              required
            />
          </div>

          {/* Row 2: Price Metrics and Stock Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
                Retail Price (Rs)
              </label>
              <input
                type="number"
                name="price"
                placeholder="750"
                min="0"
                value={form.price}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800 font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
                Active Inventory Units
              </label>
              <input
                type="number"
                name="stock"
                placeholder="25"
                min="0"
                value={form.stock}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800 font-bold"
                required
              />
            </div>
          </div>

          {/* Row 3: Parent Restaurant Branch Location dropdown */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
              Assigned Merchant Branch
            </label>
            <div className="relative">
              <select
                name="restaurantId"
                value={form.restaurantId || ""}
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800 appearance-none font-semibold cursor-pointer"
                required
              >
                <option value="">Choose Location Channel...</option>
                {restaurants.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                ▼
              </div>
            </div>
          </div>

          {/* Row 4: Intelligent Graphic Layout Frame Selector */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
              Food Item Display Graphic Banner
            </label>
            
            <div className="relative border-2 border-dashed border-gray-200 hover:border-orange-400 rounded-2xl transition-colors bg-gray-50/30 overflow-hidden group min-h-[180px] flex flex-col items-center justify-center p-6 text-center">
              {imagePreview ? (
                /* Local Upload Live Object Stream Preview Override */
                <div className="absolute inset-0 w-full h-full">
                  <img src={imagePreview} alt="New upload visualization stream" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-xs font-bold bg-white/20 px-4 py-2 rounded-xl border border-white/20 backdrop-blur-md">Switch Upload File</p>
                  </div>
                </div>
              ) : serverImage ? (
                /* Fallback layout targeting static asset directory strings on backend nodes */
                <div className="absolute inset-0 w-full h-full">
                  <img src={`http://localhost:5000/uploads/${serverImage}`} alt="Current logged product entry" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-xs font-bold bg-white/20 px-4 py-2 rounded-xl border border-white/20 backdrop-blur-md">Upload New Photo Image File</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="text-3xl block">🖼️</span>
                  <p className="text-sm font-bold text-gray-600">Click to assign photo entry</p>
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

          {/* CONTROL STRIP LAYOUT BUTTON ALIGNMENT ACTION ROW */}
          <div className="pt-5 flex items-center justify-end gap-3 border-t border-gray-100">
            <Link 
              to="/admin/foods" 
              className="px-5 py-3 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-sm font-bold transition-all"
            >
              Cancel
            </Link>
            
            <button
              type="submit"
              disabled={updating}
              className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold px-6 py-3 rounded-xl shadow-md shadow-orange-500/10 transition-all active:scale-[0.98] text-sm cursor-pointer"
            >
              {updating ? "Committing Updates..." : "Save Product Settings"}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default EditFood;