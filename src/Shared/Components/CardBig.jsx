import React from 'react'

function CardBig({ image, title, subtitle }) {
  return (
     <div className="flex flex-col gap-[20px]">
      <div className="h-[546px] w-[650px] bg-[#D9DDE4] rounded-[10px] overflow-hidden flex items-center justify-center">
        {image ? (
          <img src={image} alt={title} className="object-cover w-full h-full" />
        ) : (
          <span className="text-gray-400">No Image</span>
        )}
      </div>
    </div>
  )
}

export default CardBig
