import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import ShopDetails from "../pages/Shop/ShopDetails"
import MainLayout from "../layouts/MainLayout";

function AppRoutes() {
  return (
    <Routes>
        <Route element={<MainLayout/>}>

         <Route path="/" element={<Home />} />
         <Route path="/shop/:name" element={<ShopDetails/>}></Route>
        </Route>
    </Routes>
  );
}

export default AppRoutes;