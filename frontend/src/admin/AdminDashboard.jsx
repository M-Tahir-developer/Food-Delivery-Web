import { useEffect, useState } from "react";
import api from "../api/axios";

const AdminDashboard = () => {
const [stats, setStats] = useState({
totalFoods: 0,
totalOrders: 0,
totalRevenue: 0,
});

const loadStats = async () => {
try {
const res = await api.get("/dashboard/stats");
setStats(res.data);
console.log(res.data)
} catch (err) {
console.log(err);
}
};
useEffect(() => {
loadStats();


const interval = setInterval(() => {
  loadStats();
}, 5000);

return () => clearInterval(interval);


}, []);

return ( <div> <h2 className="text-3xl font-bold mb-8">
Dashboard 📊 </h2>


  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-2xl shadow-xl">
      <h3 className="text-lg">Total Foods</h3>
      <p className="text-4xl font-bold mt-2">
        {stats.totalFoods}
      </p>
    </div>

    <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-xl">
      <h3 className="text-lg">Total Orders</h3>
      <p className="text-4xl font-bold mt-2">
        {stats.totalOrders}
      </p>
    </div>

    <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-2xl shadow-xl">
      <h3 className="text-lg">Revenue</h3>
      <p className="text-4xl font-bold mt-2">
        Rs {stats.totalRevenue}
      </p>
    </div>

  </div>
</div>


);
};

export default AdminDashboard;
