import React from "react";
import Header from "../../Shared/Components/Header";
import CartCheckout from "../Dashboard/Components/CartCheckout";
import Produk1 from "../../Shared/Assets/Produk1.png";
import { Link } from "react-router-dom";
import FormInput from "../../Shared/Components/FormInput";
import CourierCards from "./Components/CourierCard";
function ShippingPromo() {
  return (
    <div className="font-poppins">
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
                <div className="h-[38px] w-[38px] rounded-full  text-[#B7B7B7] flex items-center justify-center border-solid">
                  2
                </div>
                <div className="w-[200px]">
                  <hr />
                </div>
                <div className="h-[38px] w-[38px] rounded-full  text-[#B7B7B7] flex items-center justify-center border-solid">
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
            {/* Data Diri */}
            <div className="flex flex-col gap-[10px]">
              {/* FIRST NAME - LAST NAME */}
              {/* FIRST - LAST NAME */}
              <div className="flex justify-between mt-[10px]">
                <FormInput label="First Name" required width="w-[332px]" />
                <FormInput label="Last Name" required width="w-[332px]" />
              </div>

              {/* FULL ADDRESS */}
              <FormInput label="Full Address" required />

              {/* CITY - STATE - POSTAL */}
              <div className="flex justify-between mt-[10px]">
                <FormInput label="City Name" required width="w-[217px]" />
                <FormInput
                  label="State / Province"
                  required
                  width="w-[217px]"
                />
                <FormInput label="Postal Code" required width="w-[217px]" />
              </div>

              {/* PHONE */}
              <FormInput label="Phone Number" required />
            </div>

            {/* //Courier Card */}
            <div className="mt-[10px] ">
              
        
              <div className="flex flex-col gap-[10px]">
                  <CourierCards></CourierCards>
                  
              </div>
            </div>
                  {/* POSTAL CODE */}
            <div className="flex items-end gap-[5px] mt-[10px]">
                <FormInput label="Postal Code" optional width="w-[656px]" />
                <div className="w-[80px] mb-[1px] mr-[4px] h-[31px] bg-[black] flex items-center justify-center text-[white] active:bg-[white] active:text-[black] active:border-[1px] duration:300 cursor-pointer"> Apply</div>
            </div>
                <Link to='/Payment' className="no-underline">
                 <div className="h-[50px] bg-[black] mt-[20px]  flex justify-center items-center text-[16px] text-[white] cursor-pointer hover:bg-[white] hover:text-[black] hover:border-solid duration-200">
                  CONTINUE TO PAYMENT
                </div>
                </Link>
           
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
              <Link to="/Cart" className="no-underline">
                <div className="h-[67px] bg-[#575757] mt-[10px]  flex justify-center items-center text-[16px] text-[white] cursor-pointer hover:bg-[white] hover:text-[black] hover:border-solid duration-200">
                  RETURN TO SHOPPING BAG
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShippingPromo;
