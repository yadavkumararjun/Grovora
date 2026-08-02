import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import ShopDetails from "../pages/Shop/ShopDetails";
import Cart from "../pages/Cart/Cart";
import Address from "../pages/Address/Address";

import Login from "../pages/Auth/Login";
import VerifyOtp from "../pages/Auth/VerifyOtp";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import Checkout from "../pages/Checkout/Checkout";
import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";
function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        <Route path="/verify-otp" element={<VerifyOtp />} />

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/shop/:id" element={<ShopDetails />} />
        <Route path="/cart" element={<Cart />} />
        

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/address" element={<Address />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
