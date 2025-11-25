import React from 'react'
import LogoItem from '../Assets/LogoItem.svg'
import LogoAbu from '../Assets/LogoAbu.svg'
import { IoCartOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className='h-[118px] flex items-center justify-center bg-[white]'style={{
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)"
  }}>
        
      <div className="gap-[450px] flex justify-center">
        <Link to="/">
               <div className="relative h-[44px] w-[35px]">
        <img
        src={LogoAbu}
        alt=""
        className="absolute top-0 left-0 h-[44px] w-[35px] transition-opacity duration-300 hover:opacity-0"
        />
    
        <img
        src={LogoItem}
        alt=""
        className="absolute top-0 left-0 h-[44px] w-[35px] opacity-0 hover:opacity-100 transition-opacity duration-300"
            />
        </div>
      </Link>
              <div className="flex items-center">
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
      
              <div className="flex items-center justify-center gap-[15px]">
                
                <CiSearch className="text-[20px] cursor-pointer"></CiSearch>
                <Link to="/Cart" className='text-[black]'>
                <IoCartOutline className="text-[20px] cursor-pointer"></IoCartOutline>
                </Link>
                <Link to="/Login" className='text-[black]'>
                <CiUser className="text-[20px] cursor-pointer"></CiUser></Link>
                
              </div>
            </div>
    </div>
  )
}

export default Header
