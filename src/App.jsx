import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Shop from "./Pages/Shop/Shop";
import Product from "./Pages/Product/Product";
import ShoppingCart from "./Pages/Cart/Components/Assets/ShoppingCart";
import LogIn from "./Pages/Signup&Login/LogIn";
import SignUp from "./Pages/Signup&Login/SignUp";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/Cart" element={<ShoppingCart />} />
        <Route path="/Login" element={<LogIn />} />
        <Route path="/Signup" element={<SignUp />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
