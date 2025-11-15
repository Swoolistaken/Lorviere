import React from 'react';

function Card({ image, title, subtitle }) {
  return (
    <div className="flex flex-col gap-[20px] items-center group cursor-pointer ">
      <div className="h-[324px] w-[324px] bg-[#D9DDE4] rounded-[10px] overflow-hidden flex items-center justify-center">
        {image ? (
          <img
            src={image}
            alt={title}
            className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-110 "
          />
        ) : (
          <span className="text-gray-400">No Image</span>
        )}
      </div>

      <div className="flex flex-col gap-[5px] items-center text-center no-underline">
        <span style={{ fontWeight: 600 }}>{title || 'Product Name'}</span>
        <span>{subtitle || 'Product Description'}</span>
      </div>
    </div>
  );
}

export default Card;
