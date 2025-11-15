import React from "react";
import { IoPersonCircleSharp } from "react-icons/io5";
import { IoMdMore } from "react-icons/io";
import { FaStar } from "react-icons/fa";

function ReviewCard({ name, time, text, rating }) {
  return (
    <div className="w-[367px] h-[147px] rounded-[10px] bg-[#FFFFFF] flex items-center justify-center">
      <div className="h-[95px] w-[328px] flex flex-col items-center justify-between">
        <div className="h-[20px] w-[318px]">
              <div className="flex justify-between">
          <div className="flex items-center">
            <IoPersonCircleSharp className="w-[20px] h-[20px]" />
            <span className="text-[13px]">{name || "Anonymous"}</span>
          </div>

          <div className="flex items-center">
            <span className="text-[8px]">{time || "Unknown"}</span>
            <IoMdMore />
          </div>
            </div>
        </div>  
      

        
        <div className="h-[59px] w-[310px] flex flex-col justify-between">
          <p className="text-[10px]">
            {text || "No review available."}
          </p>

          <div className="w-[38px] h-[15px] bg-[black] rounded-full gap-[3px] flex items-center justify-center">
            <span className="text-[white] text-[10px]">{rating || "0"}</span>
            <FaStar className="text-[white] w-[8px] h-[8px]" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default ReviewCard;
