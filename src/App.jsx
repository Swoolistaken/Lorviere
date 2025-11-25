import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Shop from "./Pages/Shop/Shop";
import Product from "./Pages/Product/Product";
import ShoppingCart from "./Pages/Cart/ShoppingCart";
import LogIn from "./Pages/Signup&Login/LogIn";
import SignUp from "./Pages/Signup&Login/SignUp";
import ShippingPromo from "./Pages/Cart/ShippingPromo";
import Payment from "./Pages/Cart/Payment";
import Review from "./Pages/Cart/Review";
import Glow from "./Pages/Glow/Glow";
import OurStore from "./Pages/OurStore/OurStore";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Glow" element={<Glow />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/Cart" element={<ShoppingCart />} />
        <Route path="/Our" element={<OurStore />} />
        <Route path="/ShippingPromo" element={<ShippingPromo />} />
        <Route path="/Login" element={<LogIn />} />
        <Route path="/Payment" element={<Payment />} />
        <Route path="/Review" element={<Review />} />
        <Route path="/Signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
