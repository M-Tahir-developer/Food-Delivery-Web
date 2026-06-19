import React from "react";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import Navbar from "./components/Navbar";

import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminRestaurants from "./admin/AdminRestaurants";
import AdminFoodlist from "./admin/AdminFoodlist"
import AddFood from "./admin/AddFood";
import EditFood from "./admin/EditFood";
import AdminOrders from "./admin/AdminOrders";

import ProtectedAdmin from "./components/ProtectedAdmin";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import CheckoutAddress from "./pages/CheckoutAddress";
import PlaceOrder from "./pages/PlaceOrder"
import OrderList from "./pages/OrderList";

// ===== USER LAYOUT =====
function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

// ===== ROUTER =====
const router = createBrowserRouter([
  
  // USER ROUTES
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/cart", element: <Cart /> },
      { path: "/checkout-address", element: <CheckoutAddress /> },
      { path: "/place-order", element: <PlaceOrder /> },
      { path: "/orders", element: <OrderList /> },
    ],
  },

  // ADMIN ROUTES (PROTECTED)
  {
    path: "/admin",
    element: (
      <ProtectedAdmin>
        <AdminLayout />
      </ProtectedAdmin>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "restaurants", element: <AdminRestaurants /> },
      { path: "foods", element: <AdminFoodlist /> },
      { path: "foods/add", element: <AddFood /> },
      { path: "foods/edit/:id", element: <EditFood /> },
      { path: "admin-order", element: <AdminOrders /> }

    // { path: "orders", element: <AdminOrders /> },
    ],
  },

]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;