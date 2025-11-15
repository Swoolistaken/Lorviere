import React from 'react';
import QR from '../assets/frame.png';
import Apple from '../assets/Apple.png';
import PlayStore from '../assets/PlayStore.png';
import LogoAbu from '../assets/LogoAbu.svg';
import Lorviere from '../assets/LORVIERE.svg';
import { FaInstagram, FaYoutube, FaFacebook, FaTiktok, FaMeta } from 'react-icons/fa6';


function Footer() {
  return (
    <div>
      <div className="h-[500px] bg-[black] flex flex-col items-center justify-center relative">
        <div className=" flex flex-col items-center h-[400px] w-[1800px] ">
          <div className="flex gap-[150px] text-[white]">
            <div className="flex flex-col gap-[10px]">
              <div className="">
                <h4>Information</h4>
              </div>
              <div className="flex flex-col gap-[5px]">
                <span>About Us</span>
                <span>Contact Us</span>
                <span>Offline Store</span>
                <span>Privacy Policy</span>
                <span>Terms and Conditions</span>
                <span>How to Pay</span>
                <span>Help Center</span>
              </div>
            </div>
            <div className="flex flex-col gap-[10px]">
              <div className="">
                <h4>Customer Care</h4>
              </div>
              <div className="flex flex-col gap-[5px]">
                <span>cs@L’ORVIERE’s.com</span>
                <span>0817427118 (Whatsapp)</span>
              </div>
              <div className="">
                <h4>Our Mobile App</h4>
              </div>
              <div className="flex flex gap-[5px]">
                <img src={QR} alt="" className="w-[120px] h-[120px] " />
                <div className="flex gap-[10px] flex-col">
                  <img src={Apple} alt="" className="h-[32px] w-[112px]" />
                  <img src={PlayStore} alt="" className="h-[62px] w-[109px]" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[10px]">
              <div className="">
                <h4>Connect With Us</h4>
              </div>
              <div className="flex gap-[15px]">
                <FaInstagram className="w-[37px] h-[37px]"></FaInstagram>
                <FaYoutube className="w-[40px] h-[37px]"></FaYoutube>
                <FaFacebook className="w-[37px] h-[37px]"></FaFacebook>
                <FaTiktok className="w-[31px] h-[37px]"></FaTiktok>
                <FaMeta className="w-[35px] h-[37px]"></FaMeta>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-[30px]">
              <div className='flex flex-col items-center gap-[10px]'>
                <img src={LogoAbu} alt="AA" className="w-[70px] h-[100px] " />
                <img src={Lorviere} alt="AA" />
              </div>

              <div>
                <span className="text-[#A1A1A1] text-[20px]">
                  The Flow Of Golden Clarity
                </span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[30px] left-[186px] text-[white] text-[16px]">
            © 2025 L’Orviere. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
