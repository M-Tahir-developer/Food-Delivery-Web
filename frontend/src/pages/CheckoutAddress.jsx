import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CheckoutAddress() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveAddress = async (e) => {
    e.preventDefault(); // Prevent standard form submit reload
    setError("");

    // check login
    if (!userId) {
      setError("Your session has expired. Please login first.");
      setTimeout(() => navigate("/login"), 2000);
      return;
    }

    // validation checks
    if (!form.fullName || !form.phone || !form.addressLine || !form.city || !form.state || !form.pincode) {
      setError("Please fill out all address information fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/address/add", {
        userId,
        fullName: form.fullName,
        phone: form.phone,
        addressLine: form.addressLine,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
      });

      console.log("Address saved:", res.data);
      
      // Navigate straight to payment / layout selection page seamlessly
      navigate("/place-order");
    } catch (err) {
      console.log("Address error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to save address details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f9fa] min-h-[calc(100vh-76px)] py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">
        
        {/* CHECKOUT PROGRESS BAR HEADER */}
        <div className="flex items-center justify-center gap-4 mb-8 text-xs font-bold uppercase tracking-wider text-gray-400">
          <span className="text-orange-500 bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">1. Delivery</span>
          <span className="h-px w-12 bg-gray-200"></span>
          <span>2. Payment</span>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <span>Delivery Address</span> 📍
          </h1>
          <p className="text-gray-400 text-sm mt-1">Please provide accurate info to avoid delivery delays.</p>
        </div>

        {/* ERROR TOAST NOTIFICATION */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 text-sm py-3 px-4 rounded-xl flex items-center gap-2 mb-6 animate-fadeIn font-medium">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* INPUT LAYOUT FORM */}
        <form onSubmit={saveAddress} className="space-y-5">
          
          {/* Row 1: Full Name & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                placeholder="e.g. John Doe"
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                placeholder="e.g. +92 300 1234567"
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>
          </div>

          {/* Row 2: Complete Address Line */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">
              Street Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="addressLine"
              value={form.addressLine}
              placeholder="House/Apartment No., Street name, Landmark reference"
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
              required
            />
          </div>

          {/* Row 3: City, State, and Pincode Grid Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">
                City <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="city"
                value={form.city}
                placeholder="Lahore"
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">
                State / Province <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="state"
                value={form.state}
                placeholder="Punjab"
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 pl-1">
                Pincode / Zip <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="pincode"
                value={form.pincode}
                placeholder="54000"
                onChange={handleChange}
                className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all text-sm text-gray-800"
                required
              />
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 rounded-2xl shadow-md shadow-orange-500/10 hover:shadow-orange-500/30 transition-all active:scale-[0.99] flex items-center justify-center gap-2 text-base mt-6 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <span>Saving Address...</span>
              </>
            ) : (
              <>
                <span>Save & Continue to Payment</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}