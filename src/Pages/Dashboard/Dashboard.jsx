import React from "react";
import Logo from "./Assets/LogoName.svg"; // path relatif dari file ini
import { CiSearch } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { Link } from "react-router-dom";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaMeta } from "react-icons/fa6";

import bg from "./Assets/Bg.jpg";
import Footer from "../../Shared/Components/Footer";
function Dashboard() {
  return (
    <div className="font-poppins  ">
      <div className=" h-[100px] gap-[550px] flex justify-center">
        <div className="flex items-center justify-center">
          <span className="text-[#959696]">English (EN)</span>
        </div>
        <div className="flex items-center">
          <div className="">
            <img src={Logo} alt="" className="w-[157px] h-[35px]" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-[15px]">
          <CiSearch className="text-[20px]"></CiSearch>
           <Link to="/Cart" className='text-[black]'>
                          <IoCartOutline className="text-[20px] cursor-pointer"></IoCartOutline>
                          </Link>
           <Link to="/Login" className='text-[black]'>
                         <CiUser className="text-[20px] cursor-pointer"></CiUser></Link>
        </div>
      </div>

      <div>
        <div className="flex gap-[30px]  justify-center">
           <Link to="/Shop" className="text-[#959696] hover:text-[black] transition no-underline">
                                      SHOP
                                    </Link>
                                    <Link to="/Glow" className="text-[#959696] hover:text-[black] transition no-underline">
                                      GLOW GUIDE
                                    </Link>
                                    <Link to="/Our" className="text-[#959696] hover:text-[black] transition no-underline">
                                      OUR STORE
                                    </Link>
        </div>
      </div>

      <div
        className=" h-[659px] flex items-center justify-center mt-[20px] "
        style={{
          background:
            "linear-gradient(to right, rgba(230, 213, 184, 0.3) 13%, rgba(249, 249, 249, 1) 47%, rgba(139, 164, 177, 0.3) 100%)",
        }}
      ></div>

      <div className="h-[680px] flex justify-center items-center gap-[300px]">
        <div className="flex flex-col items-center gap-[70px] ">
          <div className="text-center text-[30px]">
            <span>ADMIRE</span>{" "}
            <span style={{ fontWeight: 700 }}>L'ORVIERE</span>
          </div>
          <div className="w-[435px] text-center">
            <p>
              Enjoy a limited-time, complimentary{" "}
              <span style={{ fontWeight: 700 }}>travel-size</span>
            </p>
            <span>
              {" "}
              <span style={{ fontWeight: 700 }}>Foam</span> Cleanser (50ml) with
              every order of 300CHF+.
            </span>
          </div>
          <div className="h-[33px] w-[199px] flex items-center justify-center border-solid">
            DISCOVER
          </div>
        </div>

        <div
          className="w-[739px] h-[459px] flex items-center justify-center"
          style={{
            background:
              "linear-gradient(to right, rgba(230, 213, 184, 0.3) 13%, rgba(249, 249, 249, 1) 47%, rgba(139, 164, 177, 0.3) 100%)",
          }}
        ></div>
      </div>

      <div
        className="h-[605px] "
        style={{
          background:
            "linear-gradient(to right, rgba(230, 213, 184, 0.3) 13%, rgba(249, 249, 249, 1) 47%, rgba(139, 164, 177, 0.3) 100%)",
        }}
      >
        <div className="flex justify-center flex-col items-center">
          <h4 className="text-[24px] mt-[60px]">L’ORVIERE’s</h4>
          <span>Bestsellers</span>
        </div>
      </div>

      <div className="h-[700px]  flex flex-col justify-center">
        <div className="flex flex-col gap-[20px]">
          <div className="ml-[150px]">
            <h4>Our Latest Release</h4>
          </div>

          <div className="flex justify-center gap-[100px]">
            <div className="w-[412px]">
              <div className="h-[412px] bg-[#D9DDE4] rounded-[10px]"></div>
              <div className="text-center">
                <h3>Vellura</h3>
                <span>Hydrating Essence</span>
              </div>
            </div>
            <div className="w-[412px]">
              <div className="h-[412px] bg-[#D9DDE4] rounded-[10px]"></div>
              <div className="text-center">
                <h3>Vellura</h3>
                <span>Hydrating Essence</span>
              </div>
            </div>
            <div className="w-[412px]">
              <div className="h-[412px] bg-[#D9DDE4] rounded-[10px]"></div>
              <div className="text-center">
                <h3>Vellura</h3>
                <span>Hydrating Essence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
        <Footer></Footer>
      
    </div>
  );
}

export default Dashboard;
