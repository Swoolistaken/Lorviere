import React from "react";
import Footer from "../../../../Shared/Components/Footer";
import Header from "../../../../Shared/Components/Header";
import CardSmall from "../../../../Shared/Components/CardSmall";
import Produk1 from "../../../../Shared/Assets/Produk1.png"
function ShoppingCart() {
  return (
    <div>
      <Header></Header>
      <div className="h-[1500px] bg-[#F9F8FB] font-poppins flex flex-col items-center">
        <div className="w-[1300px] ">
          <div className="h-[200px] flex gap-[50px]  mt-[70px] justify-between">
            <div className="w-[800px] flex flex-col gap-[20px]">
              <h2>Shopping Bag</h2>
              <div className="flex justify-between ">
                <div className="flex h-[146px] gap-[25px]">
                  <CardSmall image={Produk1}> </CardSmall>
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3 style={{ fontWeight: 600 }} className="text-[24px]">
                        Lumiere Pure
                      </h3>
                      <span className="text-[15px]">Gentle Face Cleanser</span>
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 600 }}>RP149.000</h4>
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 600 }} className="text-[16px]">
                        {" "}
                        ADD TO WISHLIST
                      </h4>
                      <div className="flex gap-[20px]">
                        <span>Quantity</span>
                        <span className="text-[15px]">3</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[146px] flex flex-col justify-between">
                  <h3 style={{ fontWeight: 600 }} className="text-[24px]">
                    RP447.000
                  </h3>
                  <span>Remove</span>
                </div>
              </div>
            </div>

            <div className="w-[581px] h-[300px] flex flex-col justify-between">
                    <div>
                        <h2>Order Sumarry</h2>
                        <span className="text-[20px] text-[#848484]">You get FREESHIPPING from 2 promo code</span>
                    </div>
                    <hr />
                    <span className="text-[20px]" style={{fontWeight:600}}>Edit</span>
                    <div className="flex justify-between">
                        <span className="text-[20px] text-[#848484]">Subtotal</span>
                        <h4 style={{ fontWeight: 600 }}>RP149.000</h4>
                    </div>
                    <div className="h-[67px] bg-[black]  flex justify-center items-center text-[16px] text-[white] cursor-pointer hover:bg-[white] hover:text-[black] hover:border-solid duration-200">
                            PROCEED TO CHECKOUT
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
