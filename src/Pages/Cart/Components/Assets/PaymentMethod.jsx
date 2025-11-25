import { useState } from "react";

export default function PaymentMethod() {
  const [selected, setSelected] = useState("credit");

  const methods = [
    { id: "credit", label: "Credit / Debit Card" },
    { id: "va", label: "Virtual Account" },
    { id: "emoney", label: "E-Money" },
  ];

  return (
    <div className="mt-[20px]">
      <div
        className="text-[#575757] mb-[10px]"
        style={{ fontWeight: 600 }}
      >
        Payment Method
      </div>

      <div className="flex flex-col gap-[10px]">
        {methods.map((m) => {
          const active = selected === m.id;

          return (
            <div
              key={m.id}
              onClick={() => setSelected(m.id)}
              className={`h-[48px] w-[676px] flex items-center cursor-pointer
                border-[1px] px-[10px]
                ${
                  active
                    ? "bg-[black] text-[white] border-black"
                    : "bg-[white] text-[#575757] border-[#8B8B8B]"
                }
              `}
            >
              <span
                className={`text-[13px] ${
                  active ? "text-white" : "text-[#575757]"
                }`}
                style={{ fontWeight: 600 }}
              >
                {m.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
