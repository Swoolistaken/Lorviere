import { useState } from "react";

export default function CourierCards() {
  const [selected, setSelected] = useState("regular");

  const couriers = [
    {
      id: "regular",
      title: "Regular Delivery",
      desc: "Est. 3-5 days",
      price: "Rp12.500,00",
    },
    {
      id: "express",
      title: "Express Delivery",
      desc: "Est. 1-2 days",
      price: "Rp22.500,00",
    },
    {
      id: "same_day",
      title: "Same Day Delivery",
      desc: "Delivery Today",
      price: "Rp32.500,00",
    },
  ];

  return (
    <div className="mt-[20px]">
      <div
        className="text-[#575757] mb-[10px]"
        style={{ fontWeight: 600 }}
      >
        Courier Cards
      </div>

      <div className="flex flex-col gap-[10px]">
        {couriers.map((c) => {
          const active = selected === c.id;

          return (
            <div
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`h-[48px] w-[676px] flex justify-between items-center cursor-pointer
                border-[1px] 
                ${
                  active
                    ? "bg-[black] text-[white] border-black"
                    : "bg-[white] text-[#575757] border-[#8B8B8B]"
                }
              `}
            >
              <div className="ml-[10px] flex flex-col">
                <span
                  className={`text-[11px] ${
                    active ? "text-white" : "text-[#575757]"
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  {c.title}
                </span>
                <span
                  className={`text-[10px] ${
                    active ? "text-white" : "text-[#B3B3B3]"
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {c.desc}
                </span>
              </div>

              <span
                className={`mr-[10px] text-[12px] ${
                  active ? "text-white" : "text-[#575757]"
                }`}
                style={{ fontWeight: 500 }}
              >
                {c.price}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
