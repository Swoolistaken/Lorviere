import React from "react";
import Footer from "../../Shared/Components/Footer";
import Header from "../../Shared/Components/Header";
import CardSmall from "../../Shared/Components/CardSmall";
import Produk1 from "../../Shared/Assets/Produk1.png"
import CartItem from "../Dashboard/Components/CartItem";
import { Link } from "react-router-dom";
function ShoppingCart() {
  return (
    <div>
      <Header></Header>
      <div className="h-[1500px] bg-[#F9F8FB] font-poppins flex flex-col items-center bg-">
        <div className="w-[1300px] ">
          <div className="h-[200px] flex gap-[50px]  mt-[70px] justify-between">
            <div className="w-[800px] flex flex-col gap-[20px]">
              <h2>SHOPPING BAG</h2>
              <CartItem
                image={Produk1}
                title="Lorviere"
                subtitle="Gentle Face Cleanser"
                price="Rp.149.000"
                totalPrice="Rp.449.000"
                quantity="3"
              ></CartItem>
              <CartItem></CartItem>
              <CartItem></CartItem>
            </div>

            <div className="w-[1050px] h-[350px] flex items-center justify-center bg-[white]">
              <div className="w-[481px] h-[300px] flex flex-col justify-between ">
                <div>
                  <h2>Order Sumarry</h2>
                  <span className="text-[20px] text-[#848484]">
                    You get FREESHIPPING from 2 promo code
                  </span>
                </div>
                <hr />
                <span className="text-[20px]" style={{ fontWeight: 600 }}>
                  Edit
                </span>
                <div className="flex justify-between">
                  <span className="text-[20px] text-[#848484]">Subtotal</span>
                  <h4 style={{ fontWeight: 600 }}>RP149.000</h4>
                </div>
                <Link to="/ShippingPromo" className="no-underline">
                  <div className="h-[67px] bg-[black]  flex justify-center items-center text-[16px] text-[white] cursor-pointer hover:bg-[white] hover:text-[black] hover:border-solid duration-200">
                    PROCEED TO CHECKOUT
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default ShoppingCart;
