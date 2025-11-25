import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";

function SkinSection({ title, description, howToFix, whatYouNeed = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col mb-[20px]">
      {/* Header */}
      <div
        className="h-[58px] flex items-center justify-center bg-[white] rounded-[5px] cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="h-[24px] w-[1036px] flex justify-between items-center">
          <span className="ml-[20px] text-[16px] font-medium">
            {title}
          </span>

          <RiArrowDropDownLine
            className={`text-[30px] text-[#B6B6B6] transition-transform duration-300 ${
              open ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={`overflow-hidden transition-all duration-500`}
        style={{
          height: open ? "372px" : "0px",
          opacity: open ? 1 : 0,
        }}
      >
        <div
          className="h-[372px] flex flex-col items-center justify-around"
          style={{
            background:
              "linear-gradient(to right, rgba(247,247,247,1) 50%, rgba(255,255,255,1) 100%)",
          }}
        >
          {/* Description */}
          <div className="h-[84px] w-[984px] text-[#5F5F5F] text-[14px]">
            <p>{description}</p>
          </div>

          {/* How To Fix */}
          <div className="h-[62px] w-[984px] text-[#5F5F5F] text-[14px]">
            <span className="text-[14px] text-[black] font-[600]">
              How To Fix It?
            </span>
            <p>{howToFix}</p>
          </div>

          {/* What You Need */}
          <div className="h-[156px] w-[984px] text-[#5F5F5F] text-[14px]">
            <span className="text-[14px] text-[black] font-[600]">
              What You Need :
            </span>
            <ul className="list-disc ml-[20px]">
              {whatYouNeed.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkinSection;
