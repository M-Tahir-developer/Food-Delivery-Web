import { useEffect, useState } from "react";
import api from "../api/axios";

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadFoods = async () => {
    try {
      const res = await api.get("/food");
      setFoods(res.data);
    } catch (err) {
      console.log("Error fetching foods:", err);
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const addToCart = async (foodId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      await api.post("/cart/add", {
        userId: user.id,
        foodId,
        quantity: 1,
      });
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log("Add to cart error:", err);
    }
  };

  const filteredFoods = foods.filter((food) => {
    return (
      food.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || food.restaurantId?.category === category)
    );
  });

  return (
    <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
      
      {/* HERO HERO SECTION */}
      <div className="relative bg-gradient-to-br from-gray-900 via-orange-950 to-rose-950 text-white py-24 px-4 overflow-hidden text-center">
        {/* Decorative dynamic ambient glow circles */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>

        <div className="relative max-w-3xl mx-auto z-10">
          <span className="bg-white/10 backdrop-blur-md text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/10 inline-block mb-4">
            🚀 Super Fast Home Delivery
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 drop-shadow-sm leading-tight">
            Delicious Food <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
              Delivered To You
            </span> 🍔
          </h1>
          <p className="text-gray-300 text-base md:text-xl font-light max-w-xl mx-auto">
            Search your favorite premium meals, top local cuisines, and neighborhood restaurants instantly.
          </p>
        </div>
      </div>

      {/* STICKY SEARCH + FILTER INTERFACE */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/80 p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center border border-gray-100">
          
          {/* SEARCH BAR INPUT */}
          <div className="relative w-full flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search dishes, restaurants or cuisines..."
              className="w-full border border-gray-200 bg-gray-50 focus:bg-white pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm md:text-base placeholder-gray-400"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* FILTER DROPDOWN */}
          <div className="relative w-full md:w-64">
            <select
              className="w-full appearance-none border border-gray-200 bg-gray-50 pl-4 pr-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm md:text-base font-medium text-gray-700 cursor-pointer"
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Fast Food">🍟 Fast Food</option>
              <option value="Pizza">🍕 Pizza</option>
              <option value="Burger">🍔 Burger</option>
            </select>
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </div>
        </div>
      </div>

      {/* MAIN FOOD GRID */}
      <main className="max-w-6xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">
            {category ? `${category} Collection` : "Popular Food Items"}
          </h2>
          <span className="text-sm font-semibold text-gray-500 bg-white shadow-sm border px-3 py-1 rounded-full">
            {filteredFoods.length} choices found
          </span>
        </div>

        {filteredFoods.length === 0 ? (
          <div className="bg-white text-center py-16 px-4 rounded-2xl border border-dashed border-gray-200">
            <span className="text-4xl">🔍</span>
            <h3 className="mt-4 text-lg font-bold text-gray-700">No dishes found</h3>
            <p className="text-gray-400 text-sm mt-1">Try refining your search terms or filter category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {filteredFoods.map((food) => (
              <div
                key={food._id}
                className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* IMAGE BOX */}
                <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                  <img
                    src={`http://localhost:5000/uploads/${food.image}`}
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {/* Category Pill Tag Overlay */}
                  {food.restaurantId?.category && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-gray-800 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm border border-white/30">
                      {food.restaurantId.category}
                    </span>
                  )}
                </div>

                {/* INFO BODY CONTENT */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-200 line-clamp-1">
                        {food.name}
                      </h3>
                    </div>
                    
                    <p className="text-gray-400 text-xs flex items-center gap-1 mb-4 font-medium">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {food.restaurantId?.name || "Partner Restaurant"}
                    </p>
                  </div>

                  {/* PRICE & CALL TO ACTION */}
                  <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-50">
                    <div>
                      <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Price</span>
                      <p className="font-extrabold text-xl text-gray-900">
                        Rs {food.price}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart(food._id)}
                      className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-bold px-5 py-2.5 rounded-xl shadow-sm shadow-orange-500/10 hover:shadow-orange-500/30 flex items-center gap-1.5 active:scale-95 transition-all duration-150"
                    >
                      <span>Add</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;