import React from "react";
import { Link } from "react-router-dom";
import Header from "../../Shared/Components/Header";
import FormInput from "../../Shared/Components/FormInput";
import CartCheckout from "../Dashboard/Components/CartCheckout";
import Produk1 from "../../Shared/Assets/Produk1.png";
import PaymentMethod from "./Components/Assets/PaymentMethod";
function Review() {
  return (
    <div>
      <Header></Header>
      <div className="flex">
        <div
          className="w-[1500px] h-[900px] bg-[#FFFFFF] flex justify-center items-center"
          style={{
            boxShadow: "0px 4px 20px rgba(0, 0, 0,0.1)",
          }}
        >
          <div className="w-[680px] h-[790px] ">
            <div className="h-[88px] flex flex-col justify-center">
              <div className="flex  items-center justify-center ">
                <div className="h-[38px] w-[38px] rounded-full bg-[#575757] text-[white] flex items-center justify-center">
                  1
                </div>
                <div className="w-[200px]">
                  <hr />
                </div>
                <div className="h-[38px] w-[38px] rounded-full bg-[#575757] text-[white] flex items-center justify-center">
                  2
                </div>
                <div className="w-[200px]">
                  <hr />
                </div>
                <div className="h-[38px] w-[38px] rounded-full  text-[white] flex items-center justify-center bg-[#575757]">
                  3
                </div>
              </div>

              <div className="flex items-center justify-center gap-[120px]">
                <div
                  className="w-[120px] h-[42px] text-center text-[#575757]"
                  style={{
                    fontWeight: 500,
                  }}
                >
                  Shipping and Promo
                </div>
                <div
                  className="w-[120px] h-[42px] text-center text-[#575757]"
                  style={{
                    fontWeight: 300,
                  }}
                >
                  Payment and Billing
                </div>
                <div
                  className="w-[120px] h-[42px] text-center text-[#575757]"
                  style={{
                    fontWeight: 300,
                  }}
                >
                  Review and Confirm
                </div>
              </div>
            </div>
            <br />
            <br />

            <hr />

            <div className="flex flex-col">
              <div>
                <span
                  className="text-[14px] text-[#575757]"
                  style={{ fontWeight: 600 }}
                >
                  Name
                </span>
                <div className="h-[30px] border-[1px] border-[#8B8B8B]"></div>
              </div>
              <div>
                <span
                  className="text-[14px] text-[#575757]"
                  style={{ fontWeight: 600 }}
                >
                  Address
                </span>
                <div className="h-[30px] border-[1px] border-[#8B8B8B]"></div>
              </div>
              <div>
                <span
                  className="text-[14px] text-[#575757]"
                  style={{ fontWeight: 600 }}
                >
                  Phone Number
                </span>
                <div className="h-[30px] border-[1px] border-[#8B8B8B]"></div>
              </div>
              <div>
                <span
                  className="text-[14px] text-[#575757]"
                  style={{ fontWeight: 600 }}
                >
                  Courier Card
                </span>
                <div className="h-[48px] border-[1px] border-[black] flex items-center justify-between">
                  <div className="ml-[10px]">
                    <div
                      className="text-[12px] text-[#575757]"
                      style={{ fontWeight: 600 }}
                    >
                      Regular Delivery
                    </div>
                    <div className="text-[10px]">Est. 3-5 Days</div>
                  </div>

                  <span
                    className="mr-[10px] text-[12px]"
                    style={{ fontWeight: 500 }}
                  >
                    Rp.12.500
                  </span>
                </div>

                <div className="mt-[20px]">
                  <div
                    className="text-[#575757] mb-[10px]"
                    style={{ fontWeight: 600 }}
                  >
                    Payment Method
                    <div
                      className="h-[33px] w-[676px] flex items-center cursor-pointer
                border-[1px] px-[10px]"
                    >
                      <span className="text-[13px]" style={{ fontWeight: 600 }}>
                        Bank Transfer / Virtual Account
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        
          </div>
        </div>

        <div className="w-[1200px] h-[800px] flex justify-center items-center">
          <div
            className="h-[598px] w-[636px] bg-[white] flex items-center justify-center"
            style={{
              boxShadow: "0px 4px 20px rgba(0, 0, 0,0.1)",
            }}
          >
            <div className="h-[548px] w-[576px]">
              <div>
                <h2>Order Sumarry</h2>
                <span className="text-[20px] text-[#848484]">
                  You get FREESHIPPING from 2 promo code
                </span>
              </div>
              <br></br>
              <hr />

              <CartCheckout
                image={Produk1}
                name="Lumiere Pure"
                qty={3}
                price="Rp350.000,00"
                total="Rp1.050.000,00"
              ></CartCheckout>
              <CartCheckout
                image={Produk1}
                name="Lumiere Pure"
                qty={3}
                price="Rp350.000,00"
                total="Rp1.050.000,00"
              ></CartCheckout>
              <CartCheckout
                image={Produk1}
                name="Lumiere Pure"
                qty={3}
                price="Rp350.000,00"
                total="Rp1.050.000,00"
              ></CartCheckout>

              <div className="flex mt-[30px] justify-between">
                <div className="flex flex-col gap-[5px]">
                  <span className="text-[15px] text-[#848484]">
                    Delivery Fee
                  </span>
                  <h4
                    className="text-[#848484] text-[20px]"
                    style={{ fontWeight: 600 }}
                  >
                    Total
                  </h4>
                </div>

                <div className="flex flex-col items-end gap-[5px]">
                  <span className="text-[15px] text-[#848484]">Rp.120.000</span>
                  <h4
                    className="text-[#3F3F3F] text-[20px]"
                    style={{ fontWeight: 600 }}
                  >
                    Rp1.462.639,00
                  </h4>
                </div>
              </div>
              <Link  className="no-underline">
                <div className="h-[67px] bg-[black] mt-[10px]  flex justify-center items-center text-[16px] text-[white] cursor-pointer hover:bg-[white] hover:text-[black] hover:border-solid duration-200">
                  COMPLETE TRANSACTION
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Review;
