import React from "react";

function CartCheckout({ image, name, qty, price, total }) {
  return (
    <div className="mt-[20px] flex h-[80px] w-[576px] justify-between">
      <div className="flex gap-[10px]">
        <div className="w-[80px] h-[80px] rounded-[6px] overflow-hidden bg-[#000]">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-between">
          <h4 style={{ fontWeight: 600 }}>{name}</h4>
          <span className="text-[#7E7E7E]">x{qty}</span>
          <span className="text-[#7E7E7E]">{price}</span>
        </div>
      </div>

      <div className="flex items-center justify-center font-semibold">
        {total}
      </div>
    </div>
  );
}

export default CartCheckout;
