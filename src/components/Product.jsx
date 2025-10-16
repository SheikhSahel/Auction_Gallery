import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";

const Product = ({ product, handleFavoriteItemAdd }) => {
  const [fovoriteIcon, setFovoriteIcon] = useState(false);
  const isFovoriteIcon = () => {
    setFovoriteIcon(true);
  };

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-2 sm:p-4 flex items-center gap-2 sm:gap-4">
        <img className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded" src={product.image} alt={product.title} />
        <span className="text-xs sm:text-sm lg:text-base truncate max-w-[120px] sm:max-w-none">{product.title}</span>
      </td>
      <td className="text-xs sm:text-sm text-gray-800 p-2 sm:p-4">${product.currentBidPrice}</td>
      <td className="text-xs sm:text-sm text-gray-800 p-2 sm:p-4 hidden sm:table-cell">{product.timeLeft}</td>
      <td className="text-center p-2 sm:p-4">
        <button
          onClick={() => {
            isFovoriteIcon();
            handleFavoriteItemAdd(product);
          }}
          className="text-blue-600 cursor-pointer p-2"
        >
          {fovoriteIcon ? (
            <FaHeart
              size={18}
              className={`transition-colors text-red-500 cursor-not-allowed opacity-70`}
            />
          ) : (
            <FaRegHeart size={18} className={`text-black hover:text-red-500 transition-colors`} />
          )}
        </button>
      </td>
    </tr>
  );
};

export default Product;
