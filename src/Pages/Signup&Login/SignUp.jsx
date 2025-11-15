
import React from "react";
import Header from "../../Shared/Components/Header";
import Produk3 from "../../Shared/Assets/Produk3.png";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { Link } from "react-router-dom";

function SignUp() {
  return (
    <div className="bg-[#F9F8FB] font-poppins">
      <Header></Header>
      <div className="h-[852px] flex justify-between">
        <div
          className="w-[876px] bg-cover bg-center"
          style={{ backgroundImage: `url(${Produk3})` }}
        ></div>
        <div className="h-[852px] w-[975px] flex items-center justify-center">
          <div className="h-[656px] w-[575px] flex flex-col justify-between">
            <div>
              <h1>Sign Up </h1>
              <Link to="/Login" className="no-underline text-[black]">
                <span>Already have an account ?</span>
              </Link>
            </div>

            <div className="flex flex-col gap-[40px]">
              <div className="h-[234px]  flex flex-col gap-[10px]">
                <span style={{ fontWeight: 600 }}>Email Address</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="
                                            h-[38px] 
                                            rounded-[5px] 
                                            border border-[#989898]
                                            placeholder:font-poppins 
                                            placeholder:text-gray-400
                                            px-[20px]
                                        "
                />

                <span style={{ fontWeight: 600 }}>Password</span>
                <input
                  type="password"
                  placeholder="Enter your Password"
                  className="
                                                h-[38px] 
                            rounded-[5px] 
                            border border-[#989898]
                            placeholder:font-poppins 
                            placeholder:text-gray-400
                            px-[20px]
                                            "
                />
                <span style={{ fontWeight: 600 }}>Re-enter Password</span>
                <input
                  type="password"
                  placeholder="Confirm Your Password"
                  className="
                                                h-[38px] 
                            rounded-[5px] 
                            border border-[#989898]
                            placeholder:font-poppins 
                            placeholder:text-gray-400
                            px-[20px]
                                            "
                />
              </div>
              <div className="h-[48px] rounded-[5px] bg-[black] text-[white] flex items-center justify-center hover:bg-[white] hover:text-[black] duration-300 cursor-pointer">
                <span className="text-[20px] " style={{ fontWeight: 600 }}>
                  Log In
                </span>
              </div>
            </div>

            <div className="justify-center flex text-[12px] text-[#989898] flex-col gap-[10px] items-center">
              or continue with
              <div className="flex w-[164px] h-[50px] gap-[5px]">
                <div
                  className="w-[50px] bg-[#247BF3] rounded-[7px]  flex items-center justify-center cursor-pointer"
                  style={{ boxShadow: "0px 4px 10px rgba(0,0,0,0.15)" }}
                >
                  <FaFacebook className="w-[21px] h-[21px] text-[white]"></FaFacebook>
                </div>
                <div
                  className="w-[50px] bg-[white] rounded-[7px] shadow-md flex items-center justify-center cursor-pointer"
                  style={{ boxShadow: "0px 4px 10px rgba(0,0,0,0.15)" }}
                >
                  <FcGoogle className="w-[21px] h-[21px] text-[white]"></FcGoogle>
                </div>
                <div
                  className="w-[50px] bg-[black] rounded-[7px] shadow-md flex items-center justify-center cursor-pointer"
                  style={{ boxShadow: "0px 4px 10px rgba(0,0,0,0.15)" }}
                >
                  <FaApple className="w-[21px] h-[21px] text-[white]"></FaApple>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  )
}

export default SignUp
