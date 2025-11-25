// ProductCard.jsx
import CardSmall from "../../../Shared/Components/CardSmall";


function CartItem({ image, title, subtitle, price, quantity, totalPrice }) {
  return (
    <div className="flex flex-col  justify-center ">
      
      <hr className="w-[700px]"></hr>
      <div className=" h-[149px] w-[650px] flex justify-between mt-[50px]">
        
        {/* KIRI: gambar + info */}
        
        <div className="flex h-[146px] gap-[25px] ">
          <div className="h-[16px] w-[16px] rounded-full bg-[#CFCFCF] mt-[65px] flex items-center justify-center">
            <div className="h-[10px] w-[10px] bg-[black] rounded-full">
            
            </div>
          </div>
          <CardSmall image={image} />
          <div className="flex flex-col justify-between">
            {/* Title + Subtitle */}
            <div>
              <h3 style={{ fontWeight: 600 }} className="text-[24px]">
                {title}
              </h3>
              <span className="text-[15px]">{subtitle}</span>
            </div>
            {/* Price per item */}
            <div>
              <h4 style={{ fontWeight: 600 }}>{price}</h4>
            </div>
            {/* Wishlist + Quantity */}
            <div>
              <h4 style={{ fontWeight: 600 }} className="text-[16px]">
                ADD TO WISHLIST
              </h4>
              <div className="flex gap-[20px]">
                <span>Quantity</span>
                <span className="text-[15px]">{quantity}</span>
              </div>
            </div>
          </div>
        </div>
        {/* KANAN: total price + remove */}
        <div className="h-[146px] flex flex-col justify-between items-end">
          <h3 style={{ fontWeight: 600 }} className="text-[24px]">
            {totalPrice}
          </h3>
          <span className="cursor-pointer text-red-500 hover:underline">
            Remove
          </span>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
